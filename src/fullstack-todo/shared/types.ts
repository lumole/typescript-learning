/**
 * 共享类型定义
 * 前端和后端都使用这个文件中的类型
 */

// 任务接口
export interface Task {
  id: number;
  title: string;
  completed: boolean;
  createdAt: string;
}

// API 响应格式
export interface ApiResponse<T> {
  code: number;
  data: T;
  message: string;
}

// 创建任务的请求体
export interface CreateTaskRequest {
  title: string;
}

// 更新任务的请求体
export interface UpdateTaskRequest {
  completed: boolean;
}
