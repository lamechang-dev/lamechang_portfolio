import { setupServer } from "msw/node";

/**
 * 外部 API への通信を差し替えるテスト用サーバー。
 * import したテストファイルで、自動的に起動・終了する。
 * 応答を定義していない通信はエラーにし、実際の API に届かないようにする
 */
export const mswServer = setupServer();

beforeAll(() => mswServer.listen({ onUnhandledFrame: "error" }));
afterEach(() => mswServer.resetHandlers());
afterAll(() => mswServer.close());
