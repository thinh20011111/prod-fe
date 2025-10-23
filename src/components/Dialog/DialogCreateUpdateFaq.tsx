import * as React from 'react';
import {
  Button,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  IconButton,
  Typography,
  Theme,
  Grid
} from '@mui/material';
import { styled } from '@mui/material/styles';
import CloseIcon from '@mui/icons-material/Close';
import { makeStyles } from '@mui/styles';
import ButtonInherit from 'src/components/Button/ButtonInherit';
import InputText from 'src/components/Input/SocialInput/InputText';
import { useFormik } from 'formik';
import * as Yup from 'yup';

import { buttonColor, buttonStyle, modalBackdrop } from 'src/constants/styles';
import { useTheme } from '@mui/styles';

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

const stylesChip = {
  margin: '5px 10px 5px 0 !important',
  fontSize: '15px !important',
  fontWeight: 600
};

const useStyles = makeStyles((theme: Theme) => ({
  chip: stylesChip,
  chipSelected: {
    ...stylesChip,
    backgroundColor: '#E7F3FF !important',
    color: `${buttonColor.backgroundColor} !important`
  }
}));

export default function CustomizedDialogs(props) {
  const {
    open,
    setOpen,
    faqSelected,
    setFaqSelected,
    handleCreateUpdate,
    isLoadingFaq
  } = props;

  const theme: any = useTheme();
  const handleClose = () => {
    setOpen(false);
    formik.resetForm();
    setFaqSelected && setFaqSelected(null);
  };

  React.useEffect(() => {
    if (open === false) {
      formik.resetForm();
      setFaqSelected && setFaqSelected(null);
    }
  }, [open]);
  const validationSchema = Yup.object({
    question: Yup.string()
      .max(500, 'Không vượt quá 500 kí tự')
      .required('Vui lòng nhập câu hỏi'),
    answer: Yup.string()
      .max(500, 'Không vượt quá 500 kí tự')
      .required('Vui lòng nhập câu trả lời')
  });

  const formik = useFormik({
    initialValues: {
      question: '',
      answer: ''
    },
    validationSchema: validationSchema,
    onSubmit: values => {
      handleCreateUpdate(values);
    }
  });

  React.useEffect(() => {
    if (faqSelected && Object.keys(faqSelected).length) {
      formik.setValues({
        question: faqSelected?.question,
        answer: faqSelected?.answer
      });
    }
  }, [JSON.stringify(faqSelected)]);

  return (
    <div>
      <BootstrapDialog
        onClose={handleClose}
        aria-labelledby="customized-dialog-question"
        open={open}
        BackdropProps={modalBackdrop}
      >
        <BootstrapDialogTitle
          id="customized-dialog-question"
          onClose={handleClose}
        >
          <Typography
            style={{ fontWeight: 'bold', fontSize: 21 }}
            textAlign={'center'}
          >
            {faqSelected && Object.keys(faqSelected).length
              ? 'Chỉnh sửa câu hỏi'
              : 'Thiết lập câu hỏi'}
          </Typography>
        </BootstrapDialogTitle>
        <DialogContent dividers>
          <Grid container spacing={2}>
            <Grid item xs={12}>
              <Typography style={{ fontWeight: '500', fontSize: 20 }}>
                Viết riêng câu hỏi
              </Typography>
            </Grid>
            <Grid item xs={12}>
              <InputText
                field="question"
                formik={formik}
                required
                fullWidth
                placeholder="Câu hỏi"
              />
            </Grid>
            <Grid item xs={12}>
              <InputText
                field="answer"
                formik={formik}
                required
                fullWidth
                placeholder="Câu trả lời"
                multiline
                rows={4}
              />
            </Grid>
          </Grid>
        </DialogContent>
        <DialogActions>
          <Button
            sx={{
              // ...buttonStyle,
              color: theme.palette.mode === 'dark' ? '#fff' : '#050505',
              fontSize: 15,
              fontWeight: 600,
              textTransform: 'none',
              backgroundColor:
                theme.palette.mode === 'dark' ? '#4b4b4b' : '#eeeeee'
            }}
            onClick={handleClose}
          >
            Hủy
          </Button>
          <ButtonInherit
            loading={isLoadingFaq}
            disabled={
              !formik.values.question.length ||
              !formik.values.answer.length ||
              !formik.isValid ||
              !formik.dirty
            }
            action={() => {
              formik.submitForm();
            }}
            color={buttonColor.backgroundColor}
            label={
              faqSelected && Object.keys(faqSelected).length ? 'Lưu' : 'Tạo'
            }
          />
        </DialogActions>
      </BootstrapDialog>
    </div>
  );
}
