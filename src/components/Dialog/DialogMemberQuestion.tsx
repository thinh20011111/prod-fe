import * as React from 'react';
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  IconButton,
  Typography,
  Theme,
  TextField,
  styled,
  alpha
} from '@mui/material';
import CloseIcon from '@mui/icons-material/Close';
import { makeStyles } from '@mui/styles';

import ButtonInherit from 'src/components/Button/ButtonInherit';
import ButtonOption from 'src/components/Button/ButtonOption';

import { buttonColor, modalBackdrop } from 'src/constants/styles';
import InputCustom from 'src/components/Input/SocialInput/InputText';
import { TextFieldProps } from '@mui/material/TextField';
import { OutlinedInputProps } from '@mui/material/OutlinedInput';

import { CRUDMemberQuestionGroupApi } from 'src/apis/socialGroup';
import { useSelector, useDispatch } from 'react-redux';
import {
  createMemberQuestion,
  updateMemberQuestion
} from 'src/store/action/socialGroupAction';
import { isEmpty } from 'lodash';

const BootstrapDialog = styled(Dialog)(({ theme }) => ({
  '& .MuiDialogContent-root': {
    padding: theme.spacing(2)
  },
  '& .MuiDialogActions-root': {
    padding: theme.spacing(1)
  }
}));

export interface DialogTitleProps {
  id: string;
  children?: React.ReactNode;
  onClose: () => void;
}

const BootstrapDialogTitle = (props: DialogTitleProps) => {
  const { children, onClose, ...other } = props;

  return (
    <DialogTitle sx={{ m: 0, p: 2 }} {...other}>
      {children}
      {onClose ? (
        <IconButton
          aria-label="close"
          onClick={onClose}
          sx={{
            position: 'absolute',
            right: 8,
            top: 8,
            color: theme => theme.palette.grey[500]
          }}
        >
          <CloseIcon />
        </IconButton>
      ) : null}
    </DialogTitle>
  );
};

const RedditTextField = styled((props: TextFieldProps) => (
  <TextField
    InputProps={{ disableUnderline: true } as Partial<OutlinedInputProps>}
    {...props}
  />
))(({ theme }) => ({
  '& .MuiFilledInput-root': {
    border: '1px solid #e2e2e1',
    overflow: 'hidden',
    borderRadius: 8,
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

const stylesChip = {
  margin: '5px 10px 5px 0 !important',
  fontSize: 14,
  fontWeight: 600
};

const useStyles = makeStyles((theme: Theme) => ({
  chip: stylesChip,
  chipSelected: {
    ...stylesChip,
    backgroundColor: '#E7F3FF !important',
    color: `${buttonColor.backgroundColor} !important`
  },
  buttonOption: {
    width: 27,
    height: 25,
    borderRadius: '50%',
    backgroundColor: theme.palette.mode === 'light' ? '#e5e5e5' : '#4b4b4b',

    '&:hover': {
      backgroundColor: theme.palette.mode === 'light' ? '#D5D5D5' : '#424648',
      cursor: 'pointer'
    },

    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center'
  },
  formOption: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    margin: '10px 0px'
  },
  wrapFormOption: {
    padding: '5px 10px 5px 5px',
    margin: '0px 0px 10px 0px'
  }
}));

export default function CustomizedDialogs(props) {
  const classes = useStyles();
  const { open, setOpen, questionSelected, setQuestionSelected } = props;

  const dispatch = useDispatch();
  const groupSelected =
    useSelector((state: any) => state.groupReducer.groupSelected) || {};
  const [listOptions, setListOptions] = React.useState<any>([]);
  const [optionSelected, setOptionSelected] = React.useState<any>(null);
  const [text, setText] = React.useState<any>('');
  const [error, setError] = React.useState('');
  const [errorOption, setErrorOption] = React.useState(
    Array(listOptions.length).fill('')
  );

  const handleClose = () => {
    setOpen(false);
    setListOptions([]);
    setOptionSelected(null);
    setText('');
    setQuestionSelected && setQuestionSelected(null);
  };

  const optionQuestion = [
    {
      id: 'multiple_choice',
      label: 'Ô để đánh dấu'
    },
    {
      id: 'checkboxes',
      label: 'Trắc nghiệm'
    },
    {
      id: 'written_answer',
      label: 'Câu hỏi tự do'
    }
  ];

  const handleCreate = async () => {
    let data = {
      question_text: text,
      options: listOptions,
      question_type: optionSelected.id
    };

    let res: any;
    if (questionSelected && Object.keys(questionSelected).length) {
      res = await CRUDMemberQuestionGroupApi(
        'patch',
        groupSelected.id,
        { question_id: questionSelected.id },
        data
      );
    } else {
      res = await CRUDMemberQuestionGroupApi(
        'post',
        groupSelected.id,
        {},
        data
      );
    }
    if (res.status === 200) {
      handleClose();
      if (questionSelected && Object.keys(questionSelected).length) {
        dispatch(updateMemberQuestion(res.data));
      } else {
        dispatch(createMemberQuestion(res.data));
      }
    }
  };

  React.useEffect(() => {
    if (questionSelected && Object.keys(questionSelected).length) {
      setText(questionSelected.question_text);
      setListOptions(questionSelected.options);
      setOptionSelected(
        optionQuestion?.find(
          (el: any) => el.id === questionSelected.question_type
        )
      );
    }
  }, [JSON.stringify(questionSelected)]);

  const checkOption = () => {
    if (optionSelected) {
      if (
        optionSelected.id === 'multiple_choice' ||
        optionSelected?.id === 'checkboxes'
      ) {
        const hasEmptyOptions =
          listOptions.length < 2 || listOptions.some(el => !el); // Phải có ít nhất 2 tùy chọn không trống
        const hasErrorOptions =
          Array.isArray(errorOption) && errorOption.some(err => err !== ''); // Kiểm tra lỗi
        return hasEmptyOptions || hasErrorOptions || !text || !!error; // Vô hiệu hóa nút nếu có lỗi
      } else {
        return !text || !!error; // Vô hiệu hóa nút nếu văn bản trống hoặc có lỗi
      }
    } else {
      return !text || !!error; // Trường hợp mặc định
    }
  };

  const handleChangeQuestionName = value => {
    setText(value);
    if (isEmpty(value)) {
      setError('Câu hỏi không được trống');
    } else {
      const trimValue = value.trimStart().replace(/^\s+/, '');
      setError(trimValue.length > 250 ? 'Không nhập quá 250 ký tự' : '');
    }
  };

  const handleInputOptionChange = (e, index) => {
    const value = e.target.value;
    const newListOptions = [...listOptions];
    newListOptions[index] = value;
    setListOptions(newListOptions);

    const newErrors = [...errorOption];

    // check option duplicate
    const trimmedListOptions = newListOptions.map(option => option.trim());
    const uniqueValues = new Set(trimmedListOptions);
    const hasDuplicates = uniqueValues.size !== trimmedListOptions.length;

    // handle show duplicate message
    newListOptions.forEach((option, index) => {
      const trimmedOption = option.trim();

      if (hasDuplicates) {
        // show message for all items duplicate
        const isDuplicate =
          trimmedListOptions.indexOf(trimmedOption) !==
          trimmedListOptions.lastIndexOf(trimmedOption);
        newErrors[index] = isDuplicate
          ? 'Lựa chọn không được trùng giá trị'
          : '';
      } else {
        newErrors[index] = value.length > 250 ? 'Không nhập quá 250 ký tự' : '';
      }
    });

    setErrorOption(newErrors);
  };

  return (
    <div>
      <BootstrapDialog
        onClose={handleClose}
        aria-labelledby="customized-dialog-title"
        open={open}
        fullWidth
        BackdropProps={modalBackdrop}
      >
        <BootstrapDialogTitle
          id="customized-dialog-title"
          onClose={handleClose}
        >
          <Typography
            style={{ fontWeight: 'bold', fontSize: 21 }}
            textAlign={'center'}
          >
            {questionSelected ? 'Chỉnh sửa câu hỏi' : 'Tạo mới câu hỏi'}
          </Typography>
        </BootstrapDialogTitle>
        <DialogContent dividers>
          <div
            style={{
              width: '100%',
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center'
            }}
          >
            <div style={{ flexGrow: 1 }}>
              <InputCustom
                value={text}
                action={handleChangeQuestionName}
                error={error}
                placeholder="Bạn hỏi gì đi..."
              />
            </div>
            <div
              style={{
                marginLeft: 10,
                maxWidth: 170,
                width: 'inherit',
                display: 'flex',
                justifyContent: 'flex-end'
              }}
            >
              <ButtonOption
                autoChoice={
                  questionSelected && Object.keys(questionSelected).length
                    ? false
                    : true
                }
                label="Trắc nghiệm"
                options={optionQuestion}
                optionSelected={optionSelected}
                setOptionSelected={setOptionSelected}
                buttonDisplay={optionSelected?.label}
              />
            </div>
          </div>
          {optionSelected && optionSelected?.id !== 'written_answer' ? (
            <>
              <div className={classes.wrapFormOption}>
                {listOptions?.map((el: any, index: number) => (
                  <div key={index} className={classes.formOption}>
                    <RedditTextField
                      label={`Lựa chọn ${index + 1}`}
                      id={el}
                      variant="filled"
                      style={{ marginRight: 5 }}
                      fullWidth
                      value={el}
                      onChange={e => handleInputOptionChange(e, index)}
                      error={errorOption[index]}
                      helperText={errorOption[index]}
                    />
                    <div
                      onClick={() =>
                        setListOptions([
                          ...listOptions.slice(0, index),
                          ...listOptions.slice(index + 1)
                        ])
                      }
                      className={classes.buttonOption}
                    >
                      <i className="far fa-times"></i>
                    </div>
                  </div>
                ))}
              </div>
              <div style={{ width: 155 }}>
                <ButtonInherit
                  disabled={listOptions.length >= 5}
                  label={
                    <Typography style={{ fontWeight: 500 }}>
                      + Thêm lựa chọn
                    </Typography>
                  }
                  action={() => setListOptions([...listOptions, ''])}
                />
              </div>
            </>
          ) : null}
        </DialogContent>
        <DialogActions>
          <ButtonInherit
            action={handleClose}
            style={{
              // ...buttonStyle,
              textTransform: 'none'
            }}
            label="Hủy"
          />
          <ButtonInherit
            disabled={checkOption()}
            action={handleCreate}
            color={buttonColor.backgroundColor}
            label={questionSelected ? 'Lưu' : 'Tạo'}
          />
        </DialogActions>
      </BootstrapDialog>
    </div>
  );
}
