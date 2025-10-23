interface Res {
  data: any;
  message: string;
}

export interface ResponseApi {
  data: any | null | undefined;
  status: number;
  isError: boolean;
  errorMessage: string;
}
