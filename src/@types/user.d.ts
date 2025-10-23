interface ReqLogin {
  username: string;
  password: string;
}
interface ResLoginApi extends Res {
  data: {
    access_token: string;
  };
}

interface ResLogin extends ActionRedux {}

interface SearchUser {
  keyword?: string;
  includeUsers?: Array<string>;
}