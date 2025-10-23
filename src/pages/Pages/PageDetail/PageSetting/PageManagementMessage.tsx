import {
  Box,
  Button,
  ButtonGroup,
  Divider,
  Grid,
  IconButton,
  TextField,
  Theme,
  Tooltip,
  Typography
} from '@mui/material';
import CreateIcon from '@mui/icons-material/Create';
import React from 'react';
import { makeStyles, createStyles } from '@mui/styles';
import { alpha, styled, useTheme } from '@mui/material/styles';
import AvatarSocial from 'src/components/ProfileCardImage/AvatarSocial';
import avatarDefault from 'src/assets/images/avatar_default.jpg';
import {
  createOptionsAutomaticReply,
  getTeamInfoById
} from 'src/apis/socialChat.apis';
import { collapseString } from 'src/common/string';
import ButtonCustom from 'src/components/Button/Button';
import CustomizedSnackBars from 'src/components/Snackbar/SnackbarSocial';
import { buttonColor } from 'src/constants/styles';
import ButtonInherit from 'src/components/Button/ButtonInherit';
const Item = styled(Box)(({ theme }) => ({
  backgroundColor: theme.palette.mode === 'dark' ? '#1A2027' : '#fff',
  ...theme.typography.body2,
  padding: theme.spacing(1),
  color: theme.palette.text.primary,
  height: '100%'
}));

const useStyles = makeStyles((theme: Theme) =>
  createStyles({
    pageMgmMessageRoot: {
      // *NOTE* : set name class flow here pageMgm____  (pageMgm : pageManagement____)
      boxSizing: 'border-box',
      width: '100%',
      height: '80vh',
      overflow: 'hidden',
      padding: '20px',
      borderRadius: '20px',
      backgroundColor: theme.palette.mode === 'light' ? '#fafafa' : '#373536',
      display: 'flex',
      marginTop: '5vh'
    },
    pageMgmGridRoot: {
      width: '100%',
      height: '100%',
      position: 'relative'
    },
    pageMgmPreviewBoxChatRoot: {
      width: '100%',
      height: '100%',
      position: 'relative',
      backgroundColor: theme.palette.mode === 'light' ? '#fafafa' : '#373536',
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'center'
    },
    pageMgmPreviewBoxChat: {
      width: '375px',
      height: '425px',
      backgroundColor: theme.palette.mode === 'light' ? '#fafafa' : '#ddd',
      borderRadius: '18px',
      boxShadow: '0 4px 12px rgba(0, 0, 0, 0.15)',
      color: theme.palette.mode === 'light' ? '#000' : '#fff'
    },
    pageMgmPreviewHeaderChat: {
      minHeight: '60px',
      padding: '0 12px',
      display: 'flex',
      alignItems: 'center',
      borderBottom: '1px solid #ddd'
    },
    pageMgmHeaderChatBoxTitle: {
      display: 'flex',
      flexDirection: 'column',
      padding: '0 8px'
    },
    pageMgmPreviewContainerChat: {
      minHeight: '300px',
      display: 'flex',
      borderBottom: '1px solid #ddd',
      flexDirection: 'column',
      width: '100%',
      justifyContent: 'center',
      alignItems: 'center'
    },
    pageMgmPreviewHFooterChat: {
      minHeight: '60px',
      padding: '0 12px',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between'
    },
    styleRootOptionQA: {
      position: 'relative',
      width: '100%',
      maxHeight: '300px',
      overflow: 'hidden',
      height: '100%'
    },
    styleBorderRadiusQA: {
      width: '100%',
      height: '100%',
      borderRadius: '16px',
      // backgroundColor: '#fafafa',
      padding: '12px',
      display: 'flex',
      flexDirection: 'column',
      color: '#000',
      backgroundColor: theme.palette.mode === 'light' ? '#fafafa' : '#373536'
    },
    styleFormOption: {
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'space-between',
      margin: '10px 0px'
      // overflowX: 'hidden',
      // overflowY: 'scroll',
      // '&::-webkit-scrollbar': {
      //   width: '6px'
      // },
      // '&::-webkit-scrollbar-track': {
      //   backgroundColor: 'transparent'
      // },
      // '&::-webkit-scrollbar-thumb': {
      //   // backgroundColor: 'transparent',
      //   borderRadius: '20px',
      //   background: theme.palette.mode === 'dark' ? '#fafafa20' : '#1c1e2120'
      // }
    },
    buttonOption: {
      width: 27,
      height: 25,
      borderRadius: '50%',
      backgroundColor: '#333',

      '&:hover': {
        backgroundColor: '#665d5d',
        cursor: 'pointer'
      }
    },
    styleHeaderOption: {
      display: 'flex',
      justifyContent: 'space-between',
      alignItems: 'center'
    },
    styleInputOption: {
      fontSize: '14px !important',
      fontWeight: 500,
      padding: '4px 12px !important',
      width: '100%'
    },
    styleTextOptionQA: {
      fontSize: '14px !important',
      fontWeight: '600 !important',
      padding: '8px 0',
      color: theme.palette.mode === 'light' ? '#000000' : '#fff'
    },
    customScrollbar: {
      position: 'relative',
      width: '100%',
      height: '100%',
      overflow: 'auto',
      '&::-webkit-scrollbar': {
        width: '6px'
      },
      '&::-webkit-scrollbar-track': {
        backgroundColor: 'transparent'
      },
      '&::-webkit-scrollbar-thumb': {
        // backgroundColor: 'transparent',
        borderRadius: '20px',
        background: theme.palette.mode === 'dark' ? '#fafafa20' : '#1c1e2120'
      }
    },
    styleButtonAddOptions: {
      width: '100%',
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'center',
      zIndex: 200,
      position: 'relative'
    },
    styleButtonQuestion: {
      padding: '4px 12px',
      borderRadius: '8px',
      fontSize: ' 14px',
      textAlign: 'center',
      color:
        theme.palette.mode === 'light'
          ? buttonColor.backgroundColor
          : '#37353690',
      maxWidth: '80%',
      height: '100%',
      // display: 'inline',
      // wordWrap: 'break-word',
      overflow: 'hidden',
      whiteSpace: 'normal'
    },
    styleTextQuestion: {
      fontSize: ' 16px',
      fontWeight: 500,
      padding: '4px 12px',
      backgroundColor: 'transparent',
      textAlign: 'center',
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'center',
      color: '#000'
    },
    styleOptionQuestion: {
      display: 'flex',
      justifyContent: 'space-between',
      padding: '4px 12px',
      borderRadius: '8px',
      backgroundColor: theme.palette.mode === 'light' ? '#f0f2f5' : '#ddd'
    },
    styleButtonSaveOptions: {
      padding: '4px 12px',
      borderRadius: '8px',
      fontSize: ' 14px',
      border: 'none',
      textAlign: 'center',
      color: buttonColor.backgroundColor,
      textDecoration: 'none',
      width: 'fit-content',
      textTransform: 'none'
    },
    styleBoxButtonSave: {
      width: '100%',
      height: '50px',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'flex-end',
      position: 'absolute',
      bottom: 0,
      left: 0,
      zIndex: 20,
      backgroundColor: 'transparent',
      padding: '4px 12px',
      gap: 3
    },
    styleTextField: {
      color: '#000'
    }
  })
);

const RedditTextField = styled((props: any) => {
  const {
    handleRemoveOption,
    handleChangeQuestion,
    handleChangeAnswer,
    index,
    listOptions,
    question,
    answer,
    paramParent,
    setParamParent
  } = props;
  const classes = useStyles();
  const theme = useTheme();
  const [isShowOption, setIsShowOption] = React.useState<boolean>(true);
  const handleToggleShowQAOption = () => {
    setIsShowOption(!isShowOption);
  };

  React.useEffect(() => {
    if (!question && !answer) {
      setIsShowOption(false);
    }
  }, []);
  React.useEffect(() => {
    if (paramParent) {
      setIsShowOption(true);
      setParamParent(false);
    }
  }, [paramParent]);
  return (
    <Box className={classes.styleRootOptionQA}>
      {isShowOption ? (
        <Box className={classes.styleOptionQuestion}>
          <Typography className={classes.styleTextQuestion}>
            <span style={{ fontWeight: 600 }}>Câu hỏi {index + 1}: </span>{' '}
            {collapseString(question, 30)}
          </Typography>
          <IconButton
            color={theme.palette.mode === 'light' ? 'primary' : 'info'}
            aria-label="create options automatic reply"
            onClick={handleToggleShowQAOption}
            style={{ width: 'fit-content' }}
          >
            <CreateIcon />
          </IconButton>
        </Box>
      ) : (
        <Box className={classes.styleBorderRadiusQA}>
          <Box className={classes.styleHeaderOption}>
            <Typography className={classes.styleTextOptionQA}>
              Câu hỏi {index + 1}
            </Typography>
            <ButtonGroup variant="text" aria-label="text button group">
              <Button
                onClick={handleRemoveOption}
                sx={{
                  color:
                    theme.palette.mode === 'light'
                      ? buttonColor.backgroundColor
                      : '#fff'
                }}
              >
                {<i className="far fa-times"></i>}
              </Button>
              <Button
                onClick={
                  question && answer ? handleToggleShowQAOption : () => {}
                }
                sx={{
                  color:
                    theme.palette.mode === 'light'
                      ? buttonColor.backgroundColor
                      : '#fff'
                }}
              >
                {<i className="fa-light fa-chevron-up"></i>}
              </Button>
            </ButtonGroup>
          </Box>
          <TextField
            id="standard-basic"
            variant="outlined"
            onChange={handleChangeQuestion}
            autoFocus
            color={
              (listOptions &&
                !listOptions[index].question &&
                listOptions[index].question.length === 0) ||
              listOptions[index].question.length > 50
                ? 'error'
                : 'info'
            }
            helperText={
              listOptions &&
              !listOptions[index].question &&
              listOptions[index].question.length === 0
                ? 'Câu hỏi không được bỏ trống.'
                : listOptions[index].question.length > 50
                ? 'Số kí tự không vượt quá 50'
                : ''
            }
            FormHelperTextProps={{
              style: { color: 'red' }
            }}
            sx={{ color: '#000 !important' }}
            label={` ${
              listOptions &&
              listOptions[index] &&
              listOptions[index].question.length
            }/50`}
            value={question}
          />
          <Typography className={classes.styleTextOptionQA}>
            Câu trả lời
          </Typography>
          <TextField
            id="standard-basic"
            variant="outlined"
            rows={3}
            multiline
            color={
              (listOptions &&
                !listOptions[index].answer &&
                listOptions[index].answer.length === 0) ||
              listOptions[index].answer.length > 500
                ? 'error'
                : 'info'
            }
            onChange={handleChangeAnswer}
            helperText={
              listOptions &&
              !listOptions[index].answer &&
              listOptions[index].answer.length === 0
                ? 'Câu trả lời không được bỏ trống.'
                : listOptions[index].answer.length > 500
                ? 'Số kí tự không vượt quá 500'
                : ''
            }
            FormHelperTextProps={{
              style: { color: 'red' }
            }}
            value={answer}
            label={` ${
              listOptions &&
              listOptions[index] &&
              listOptions[index].answer.length
            }/500`}
          />
        </Box>
      )}
    </Box>
  );
})(({ theme }) => ({
  '& .MuiFilledInput-root': {
    overflow: 'hidden',
    padding: '0px !important',
    borderRadius: 8,
    color: '#000',
    backgroundColor: theme.palette.mode === 'light' ? '#fcfcfb' : '#2b2b2b',
    transition: theme.transitions.create([
      'border-color',
      'background-color',
      'box-shadow'
    ]),
    fontFamily: [
      '-apple-system',
      'BlinkMacSystemFont',
      '"Segoe UI"',

      'Roboto',
      '"Helvetica Neue"',
      'Arial',
      'sans-serif',
      '"Apple Color Emoji"',
      '"Segoe UI Emoji"',
      '"Segoe UI Symbol"'
    ].join(','),
    '&:hover': {
      backgroundColor: 'transparent'
    },
    '&.Mui-focused': {
      backgroundColor: 'transparent',
      boxShadow: `${alpha(theme.palette.primary.main, 0.25)} 0 0 0 2px`,
      borderColor: theme.palette.primary.main
    }
  }
}));

interface AutomaticReplyQA {
  option: string;
  question: string;
  answer: string;
}

const PageManagementMessage = props => {
  const { pageInfo, pageId } = props;
  const [listOptions, setListOptions] = React.useState<AutomaticReplyQA[]>([]);
  const [initialAutomatedReplyQA, setInitialAutomaticReplyQA] = React.useState<
    AutomaticReplyQA[]
  >([]);

  const fetchPageInfoWithTeam = async () => {
    try {
      const teamId = pageInfo.id;
      const response = await getTeamInfoById(teamId);
      if (response.status === 200) {
        if (
          response.data.teamInfo &&
          response.data.teamInfo.automatic_reply &&
          response.data.teamInfo.automatic_reply.length > 0
        ) {
          setListOptions(response.data.teamInfo.automatic_reply);
          setInitialAutomaticReplyQA(response.data.teamInfo.automatic_reply);
        }
      }
    } catch (error) {}
  };
  React.useEffect(() => {
    if (pageInfo) {
      fetchPageInfoWithTeam();
    }
  }, [pageInfo]);
  const removeOption = index => {
    if (listOptions.length > 0) {
      setListOptions([
        ...listOptions.slice(0, index),
        ...listOptions.slice(index + 1)
      ]);
    }
  };

  const [isToastMessage, setIsToastMessage] = React.useState<boolean>(false);
  const [codeToastMessage, setCodeToastMessage] = React.useState<number>(400);
  const [paramParent, setParamParent] = React.useState<boolean>(false);
  const handleSaveAutomaticReply = async () => {
    try {
      const teamId = pageInfo.id;

      const automatic_reply = listOptions.map((option: any) => {
        return {
          option: option.option,
          question: option.question.trim(),
          answer: option.answer.trim()
        };
      });
      const response = await createOptionsAutomaticReply(
        teamId,
        automatic_reply
      );
      if (response.status === 200) {
        setIsToastMessage(true);
        setCodeToastMessage(200);
      }
    } catch (error) {
      setIsToastMessage(true);
      setCodeToastMessage(401);
    }
  };
  const theme = useTheme();
  const classes = useStyles();
  const [isValidateFromCreateQA, setIsValidateFromCreateQA] =
    React.useState<boolean>(true);
  React.useEffect(() => {
    setIsValidateFromCreateQA(initialAutomatedReplyQA === listOptions);
    if (listOptions && listOptions.length > 0) {
      setIsValidateFromCreateQA(
        listOptions.some(el => !el.question || !el.answer)
      );
    }
  }, [listOptions]);
  return (
    <Box className={classes.pageMgmMessageRoot}>
      <Grid container spacing={2} className={classes.pageMgmGridRoot}>
        <Grid item xs={7} className={classes.customScrollbar}>
          <Item sx={{ height: 'auto', backgroundColor: 'transparent' }}>
            <Typography
              sx={{
                width: '100%',
                textAlign: 'center',
                fontSize: '28px',
                fontWeight: 600,
                padding: '12px 0'
              }}
            >
              Thiết lập tin nhắn tự động
            </Typography>

            <Box>
              <Typography
                sx={{
                  width: '100%',
                  fontSize: '16px',
                  fontWeight: 700,
                  padding: '12px 0 4px'
                }}
              >
                Câu hỏi thường gặp
              </Typography>
              <Typography
                sx={{
                  width: '100%',
                  fontSize: '15px',
                  fontWeight: 400
                }}
              >
                Gợi ý những câu mà mọi người có thể hỏi Trang của bạn, rồi thiết
                lập tin trả lời tự động cho các câu hỏi đó.
              </Typography>
              <Divider />
              {listOptions &&
                listOptions.length > 0 &&
                listOptions.map((el: any, index: number) => (
                  <Box key={index} className={classes.styleFormOption}>
                    <RedditTextField
                      paramParent={paramParent}
                      setParamParent={setParamParent}
                      key={index}
                      question={el.question}
                      answer={el.answer}
                      index={index}
                      listOptions={listOptions}
                      handleChangeQuestion={e => {
                        if (e.target.value.length <= 50) {
                          setListOptions([
                            ...listOptions.slice(0, index),
                            {
                              ...el,
                              question:
                                e.target.value.length <= 50 && e.target.value
                            },
                            ...listOptions.slice(index + 1)
                          ]);
                        }
                      }}
                      handleChangeAnswer={e => {
                        if (e.target.value.length <= 500) {
                          setListOptions([
                            ...listOptions.slice(0, index),
                            {
                              ...el,
                              answer:
                                e.target.value.length <= 500 && e.target.value
                            },
                            ...listOptions.slice(index + 1)
                          ]);
                        }
                      }}
                      handleRemoveOption={() => removeOption(index)}
                    />
                  </Box>
                ))}
              <Box className={classes.styleButtonAddOptions}>
                <Tooltip
                  arrow
                  title={
                    listOptions.length >= 5
                      ? 'Có thể hiện thị tối đa 5 câu hỏi ở đầu đoạn chat.'
                      : 'Thêm câu trả lời tự động.'
                  }
                  style={{ width: '200px' }}
                >
                  <Box sx={{ width: '100%', height: '100%' }}>
                    <Button
                      sx={{
                        textTransform: 'none',
                        width: 180,
                        textAlign: 'center',
                        zIndex: 100,
                        color: buttonColor.backgroundColor
                      }}
                      variant="outlined"
                      // color="inherit"
                      disabled={listOptions.length >= 5 ? true : false}
                      onClick={() =>
                        setListOptions([
                          ...listOptions,
                          {
                            option: `option-${
                              listOptions ? listOptions.length + 1 : '0'
                            }`,
                            question: '',
                            answer: ''
                          }
                        ])
                      }
                    >
                      + Thêm lựa chọn
                    </Button>
                  </Box>
                </Tooltip>
              </Box>
            </Box>
          </Item>
        </Grid>
        <Box className={classes.styleBoxButtonSave}>
          <ButtonInherit
            label={'Đặt lại'}
            style={{
              padding: '4px 12px',
              borderRadius: '4px',
              fontSize: ' 14px',
              border: 'none',
              textAlign: 'center',
              // color: buttonColor.backgroundColor,
              textDecoration: 'none',
              width: 'fit-content',
              textTransform: 'none',
              height: '36px'
              // backgroundColor: '#fafafa'
            }}
            action={() => setListOptions([])}
          />
          <Tooltip
            arrow
            title={
              isValidateFromCreateQA
                ? 'Bạn phải giải quyết hết các lỗi mới có thể lưu thay đổi.'
                : 'Lưu lại những thiết lập câu trả lời tự động.'
            }
          >
            <Box
              sx={{
                cursor: isValidateFromCreateQA ? 'not-allowed' : 'pointer'
              }}
            >
              <ButtonCustom
                label={'Lưu thay đổi'}
                style={{
                  padding: '4px 12px',
                  borderRadius: '4px',
                  fontSize: ' 14px',
                  border: 'none',
                  textAlign: 'center',
                  color: '#fff',
                  textDecoration: 'none',
                  width: 'fit-content',
                  textTransform: 'none',
                  backgroundColor: isValidateFromCreateQA
                    ? buttonColor.backgroundColor
                    : buttonColor.backgroundColor,

                  '&:hover': {
                    backgroundColor: `${buttonColor.backgroundColor} !important`
                  }
                }}
                disabled={isValidateFromCreateQA}
                action={() => {
                  handleSaveAutomaticReply()
                  setParamParent(true)
                }}
              />
            </Box>
          </Tooltip>
        </Box>
        <Grid item xs={5}>
          <Item
            sx={{
              height: 'auto',
              backgroundColor: 'transparent'
            }}
            className={classes.pageMgmPreviewBoxChatRoot}
          >
            <Box className={classes.pageMgmPreviewBoxChat}>
              <Box className={classes.pageMgmPreviewHeaderChat}>
                <AvatarSocial
                  type="feed"
                  style={{ width: 36, height: 36 }}
                  avatarObj={
                    pageInfo?.avatar_media ?
                      pageInfo?.avatar_media?.show_url ??
                      pageInfo?.avatar_media?.url
                      : avatarDefault
                  }
                />
                <Box className={classes.pageMgmHeaderChatBoxTitle}>
                  <Typography
                    sx={{ fontSize: '14px', fontWeight: 500, color: '#000' }}
                  >
                    {pageInfo.title}
                  </Typography>
                  <Typography
                    sx={{
                      fontSize: '12px',
                      fontWeight: 400,
                      opacity: 0.8,
                      color: '#000'
                    }}
                  >
                    Thường trả lời ngay lập tức
                  </Typography>
                </Box>
              </Box>
              <Box className={classes.pageMgmPreviewContainerChat}>
                {listOptions &&
                  listOptions.length > 0 &&
                  listOptions.map((el: any) => (
                    <Button
                      key={el.option}
                      className={classes.styleButtonQuestion}
                      sx={{
                        textTransform: 'none',
                        color:
                          theme.palette.mode === 'light'
                            ? ''
                            : 'InfoText !important'
                      }}
                    >
                      {el.question}
                    </Button>
                  ))}
              </Box>
              <Box className={classes.pageMgmPreviewHFooterChat}>
                <Typography
                  sx={{ fontSize: '14px', opacity: 0.75, color: '#000' }}
                >
                  Bạn nói gì đi...
                </Typography>
                <IconButton
                  sx={{ fontSize: '20px' }}
                  color={theme.palette.mode === 'light' ? 'primary' : 'info'}
                  // disabled
                >
                  <i className="fa-solid fa-paper-plane-top"></i>
                </IconButton>
              </Box>
            </Box>
          </Item>
        </Grid>
      </Grid>
      {isToastMessage && (
        <CustomizedSnackBars
          open={isToastMessage}
          setOpen={setIsToastMessage}
          message={
            codeToastMessage === 200
              ? 'Lưu thành công.'
              : codeToastMessage === 401
              ? 'Câu hỏi hoặc câu trả lời có có thể bị trống.'
              : 'Chúng tôi đã ghi nhận lỗi này. Vui lòng tải lại trang.'
          }
          code={codeToastMessage}
        />
      )}
    </Box>
  );
};

export default PageManagementMessage;
