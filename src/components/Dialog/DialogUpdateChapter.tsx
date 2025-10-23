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
import { CRUDChapters } from 'src/apis/socialCourse.api';

const useStyles = makeStyles((theme: Theme) => ({
  titleDialog: {
    fontWeight: 'bold !important',
    fontSize: '21px !important'
  },
  titleContent: {
    fontWeight: '500 !important',
    fontSize: '20px !important'
  },
  button: {
    ...buttonStyle,
    textTransform: 'none'
  }
}));

const BootstrapDialog = styled(Dialog)(({ theme }) => ({
  '& .MuiDialogContent-root': {
    padding: theme.spacing(2)
  },
  '& .MuiPaper-root': {
    width: 500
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

export default function CustomizedDialogs(props) {
  const {
    open,
    setOpen,
    chapterSelected,
    setChapterSelected,
    courseInfo,
    listChapter,
    setListChapter
  } = props;

  const classes = useStyles();
  const [isLoading, setIsLoading] = React.useState<any>(false);
  const [isValidForm, setIsValidForm] = React.useState<any>(false);

  const handleClose = () => {
    setOpen(false);
    formik.resetForm();
    setChapterSelected && setChapterSelected(null);
  };

  const handleCreateUpdate = async (data: any, type: any) => {
    let res: any;
    if (chapterSelected && Object.keys(chapterSelected).length) {
      res = await CRUDChapters(
        'patch',
        courseInfo?.id,
        chapterSelected?.id,
        data
      );
    } else {
      res = await CRUDChapters('post', courseInfo?.id, null, data);
    }
    if (res.status === 200) {
      if (type == 'create') {
        setListChapter(prev => [...prev, res.data]);
      } else {
        setListChapter(prev =>
          prev?.map((el: any) => (el.id === chapterSelected.id ? res.data : el))
        );
      }
      setIsLoading(false);
      handleClose();
    }
  };

  const validationSchema = Yup.object({
    title: Yup.string()
      .transform(value => (typeof value === 'string' ? value.trim() : value))
      .max(120, 'Tên chương không vượt quá 120 ký tự')
      .nullable()
  });

  const formik = useFormik({
    validationSchema: validationSchema,
    initialValues: {
      title: '',
      ordinal_number: ''
    },
    onSubmit: async (values, { setFieldError }) => {
      try {
        if (!chapterSelected) {
          await handleCreateUpdate(values, 'create');
        }
        if (chapterSelected) {
          await handleCreateUpdate(values, 'update');
        }
      } catch (err: any) {
        setFieldError('title', err.response?.data.error);
        setIsLoading(false);
        setIsValidForm(false);
      }
    }
  });

  React.useEffect(() => {
    setIsValidForm(!!formik.values.title.trim().length);
  }, [formik.values.title]);

  React.useEffect(() => {
    if (chapterSelected && Object.keys(chapterSelected).length) {
      formik.setValues({
        title: chapterSelected?.title,
        ordinal_number: chapterSelected?.ordinal_number
      });
    }
  }, [JSON.stringify(chapterSelected)]);
  return (
    <div>
      <BootstrapDialog
        onClose={handleClose}
        aria-labelledby="customized-dialog-title"
        open={open}
        BackdropProps={modalBackdrop}
      >
        <BootstrapDialogTitle
          id="customized-dialog-title"
          onClose={handleClose}
        >
          <Typography className={classes.titleDialog} textAlign={'center'}>
            {chapterSelected && Object.keys(chapterSelected).length
              ? 'Chỉnh sửa tiêu đề chương'
              : 'Thêm chương '}
          </Typography>
        </BootstrapDialogTitle>
        <DialogContent dividers>
          <Grid container spacing={2}>
            <Grid item xs={12}>
              <Typography className={classes.titleContent}>
                {chapterSelected && Object.keys(chapterSelected).length
                  ? 'Chỉnh sửa tiêu đề chương'
                  : 'Thêm chương'}
              </Typography>
            </Grid>
            <Grid item xs={12}>
              <InputText
                field="title"
                formik={formik}
                required
                fullWidth
                placeholder="Tiêu đề chương"
              />
            </Grid>
          </Grid>
        </DialogContent>
        <DialogActions>
          <ButtonInherit label="Hủy" action={handleClose} />
          <ButtonInherit
            loading={isLoading}
            disabled={!isValidForm}
            action={() => {
              setIsLoading(true);
              formik.setFieldValue(
                'ordinal_number',
                listChapter?.length
                  ? listChapter[listChapter?.length - 1]?.ordinal_number + 1
                  : 1
              );
              formik.submitForm();
            }}
            color={buttonColor.backgroundColor}
            label="Lưu"
          />
        </DialogActions>
      </BootstrapDialog>
    </div>
  );
}
