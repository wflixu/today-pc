import { router } from "@/router";
import { useAuthStore } from "@/stores/auth";
import {
  HttpClient,
  HttpRequest,
  HttpResponse,
  type HttpEvent,
  type HttpHandlerFn,
} from "obfetch";
import { Observable, catchError, map, throwError } from "rxjs";

export const apiHost = import.meta.env.VITE_API_HOST;

export interface IRes<T = any> {
  code: number;
  msg: string;
  data: T;
}

export const curl = new HttpClient({
  baseURL: apiHost,
});

function tokenInterceptor(
  req: HttpRequest<unknown>,
  next: HttpHandlerFn
): Observable<HttpEvent<unknown>> {
  const authStore = useAuthStore();
  const token = authStore.token;
  if (token) {
    const reqWithHeader = req.clone({
      headers: req.headers.set("Authorization", token),
    });
    return next(reqWithHeader);
  }

  return next(req);
}

/** token 失效：清掉本地登录态，带上当前地址去登录页 */
function redirectToLogin() {
  const authStore = useAuthStore();
  authStore.cleanToken();

  const current = router.currentRoute.value;
  if (current.name === "Login") return;

  router.replace({
    name: "Login",
    query: current.fullPath ? { redirect: current.fullPath } : {},
  });
}

/**
 * 后端 401 有两种形态：
 *   1. HTTP 401 —— 走 error 通道，靠 catchError 捕获
 *   2. 响应体 code === 401 —— 走正常通道，靠 map 检查
 * 两条都接上，避免任何一种形态被漏掉。
 */
function responseAuthCheck(
  req: HttpRequest<unknown>,
  next: HttpHandlerFn
): Observable<HttpEvent<unknown>> {
  return next(req).pipe(
    map((event: HttpEvent<any>) => {
      if (event instanceof HttpResponse && event.body?.code === 401) {
        redirectToLogin();
      }
      return event;
    }),
    catchError((error: any) => {
      const status = error?.status ?? error?.statusCode;
      if (status === 401) {
        redirectToLogin();
      }
      return throwError(() => error);
    })
  );
}

curl.use([tokenInterceptor, responseAuthCheck]);

export default curl;
