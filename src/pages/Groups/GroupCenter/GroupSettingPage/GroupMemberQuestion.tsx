import React from 'react';
import { boxShadow, buttonColor, buttonStyle } from 'src/constants/styles';
import {
  Theme,
  Typography,
  Button,
  FormGroup,
  FormControlLabel,
  Checkbox,
  Radio,
  Divider,
  Box
} from '@mui/material';
import InputText from 'src/components/Input/SocialInput/InputText';
import { makeStyles } from '@mui/styles';
import ButtonInherit from 'src/components/Button/ButtonInherit';
import DialogMemberQuestion from 'src/components/Dialog/DialogMemberQuestion';
import { useSelector, useDispatch } from 'react-redux';
import { CRUDMemberQuestionGroupApi } from 'src/apis/socialGroup';
import { getMemberQuestionReq } from 'src/store/action/socialGroupAction';
import DialogConfirmDelete from 'src/components/Dialog/DialogConfirmDelete';

const useStyles = makeStyles((theme: Theme) => ({
  divCreateRule: {
    ...boxShadow,
    borderRadius: 10,
    width: '45%',
    padding: 15,
    [theme.breakpoints.down('xl')]: {
      width: '60%'
    },
    marginBottom: 20
  },
  divFlex: {
    width: '100%',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between'
  }
}));

const GroupMemberQuestion = ({ memberQuestions }) => {
  const classes = useStyles();
  const dispatch = useDispatch();
  const [openMemberQuestion, setOpenMemberQuestion] = React.useState(false);
  const [openDialogConfirmDelete, setOpenDialogConfirmDelete] =
    React.useState(false);
  const [optionSelected, setOptionSelected] = React.useState<any>(null);
  const groupSelected =
    useSelector((state: any) => state.groupReducer.groupSelected) || {};
  const [questionSelected, setQuestionSelected] = React.useState<any>(null);

  const handleAction = async (type: any) => {
    let res = await CRUDMemberQuestionGroupApi(
      type,
      groupSelected.id,
      {
        question_id: optionSelected.id
      },
      {}
    );
    if (res.status === 200) {
      setOpenDialogConfirmDelete(false);
      dispatch(getMemberQuestionReq('get', groupSelected.id));
    }
  };

  return (
    <>
      <Box
        className={classes.divCreateRule}
        sx={{ backgroundColor: 'background.primary' }}
      >
        <div className={classes.divFlex}>
          <Typography variant="h6">Câu hỏi chọn thành viên</Typography>
          <Button
            disabled={memberQuestions.length === 3}
            style={{ ...buttonStyle, textTransform: 'none' }}
            onClick={() => setOpenMemberQuestion(true)}
          >
            Tạo câu hỏi
          </Button>
        </div>
      </Box>

      {memberQuestions?.map((item: any, index: any) => (
        <Box
          key={index}
          className={classes.divCreateRule}
          sx={{ backgroundColor: 'background.primary' }}
        >
          <Typography>Câu hỏi {index + 1}</Typography>
          <Typography
            style={{
              fontWeight: 500,
              wordBreak: 'break-all',
              margin: '10px 0px'
            }}
          >
            {item.question_text}
          </Typography>

          <FormGroup>
            {item.question_type === 'multiple_choice' ? (
              item?.options?.map((el: any, i) => (
                <React.Fragment key={i}>
                  <FormControlLabel
                    disabled
                    control={<Checkbox />}
                    label={el}
                    sx={{
                      wordBreak: 'break-word'
                    }}
                  />
                  {i + 1 !== item.options.length ? <Divider /> : null}
                </React.Fragment>
              ))
            ) : item.question_type === 'checkboxes' ? (
              item?.options?.map((el: any, i) => (
                <React.Fragment key={i}>
                  <FormControlLabel
                    disabled
                    control={<Radio />}
                    label={el}
                    sx={{
                      wordBreak: 'break-word'
                    }}
                  />
                  {i + 1 !== item.options.length ? <Divider /> : null}
                </React.Fragment>
              ))
            ) : (
              <InputText
                multiline
                rows={3}
                disabled
                fullWidth
                placeholder="Nhập câu trả lời..."
              />
            )}
          </FormGroup>

          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'flex-end',
              margin: '20px 0px'
            }}
          >
            <div style={{ width: 150, marginRight: 20 }}>
              <ButtonInherit
                label="Chỉnh sửa"
                color={buttonColor.backgroundColor}
                fullWidth
                action={() => {
                  setQuestionSelected(item);
                  setOpenMemberQuestion(true);
                }}
              />
            </div>
            <div style={{ width: 150 }}>
              <ButtonInherit
                fullWidth
                label="Xóa"
                action={() => {
                  setOpenDialogConfirmDelete(true);
                  setOptionSelected(item);
                }}
              />
            </div>
          </div>
        </Box>
      ))}

      <DialogConfirmDelete
        open={openDialogConfirmDelete}
        handleClose={() => {
          setOpenDialogConfirmDelete(false);
          setOptionSelected(null);
        }}
        action={() => handleAction('delete')}
        title="Xóa câu hỏi"
        text="Bạn có chắc chắn muốn xóa câu hỏi này không? Hành động này không thể hoàn tác."
      />

      <DialogMemberQuestion
        open={openMemberQuestion}
        setOpen={setOpenMemberQuestion}
        questionSelected={questionSelected}
        setQuestionSelected={setQuestionSelected}
      />
    </>
  );
};

export default GroupMemberQuestion;
