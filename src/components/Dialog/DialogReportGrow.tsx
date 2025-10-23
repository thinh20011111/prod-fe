import CloseIcon from '@mui/icons-material/Close';
import {
  Dialog,
  DialogContent,
  DialogTitle,
  IconButton,
  Theme,
  Typography
} from '@mui/material';
import { styled } from '@mui/material/styles';
import { createStyles, makeStyles } from '@mui/styles';
import { useFormik } from 'formik';
import * as React from 'react';
import { postRepostGrow } from 'src/apis/socialGrow.api';
import ButtonInherit from 'src/components/Button/ButtonInherit';
import { buttonColor, modalBackdrop } from 'src/constants/styles';
import SocialFieldUpdate from '../SocialFieldUpdate/SocialFieldUpdate';
import * as Yup from 'yup';
import { reportCourseApi } from 'src/apis/socialCourse.api';
const BootstrapDialog = styled(Dialog)(({ theme }) => ({
  '& .MuiDialogContent-root': {
    padding: theme.spacing(2),
    overflowY: 'auto',
    borderBottom: 'unset !important'
  },
  '& .MuiDialogActions-root': {
    padding: theme.spacing(1)
  },
  '& .MuiDialog-paper': {
    minHeight: '80vh !important'
  }
}));

const useStyles = makeStyles(
  (theme: Theme) =>
    createStyles({
      root: {
        width: 600,
        overflowY: 'hidden',
        '&:hover': {
          overflowY: 'hidden'
        },
        '&:hover&::-webkit-scrollbar': {
          width: '10px'
        },
        '&::-webkit-scrollbar-track': {
          background: '#f1f1f1'
        },
        '&::-webkit-scrollbar-thumb': {
          background: '#bdbdbd',
          borderRadius: 10
        },
        padding: '20px'
      }
    }),
  { index: 1 }
);

export interface DialogTitleProps {
  id: string;
  children?: React.ReactNode;
  onClose: () => void;
  back?: () => void;
}

const BootstrapDialogTitle = (props: DialogTitleProps) => {
  const { children, onClose, back, ...other } = props;

  return (
    <DialogTitle sx={{ m: 0, p: 2 }} {...other}>
      {back ? (
        <IconButton
          aria-label="close"
          onClick={back}
          sx={{
            position: 'absolute',
            left: 12,
            top: 12,
            height: 36,
            width: 36,
            color: theme => theme.palette.grey[500],
            backgroundColor: '#e5e5e5'
          }}
        >
          <i
            className="fa-regular fa-arrow-left-long"
            style={{ fontSize: 18 }}
          ></i>
        </IconButton>
      ) : null}
      {children}
      {onClose ? (
        <IconButton
          aria-label="close"
          onClick={onClose}
          sx={{
            position: 'absolute',
            right: 12,
            top: 12,
            height: 36,
            width: 36,
            color: theme => theme.palette.grey[500],
            backgroundColor: '#e5e5e5'
          }}
        >
          <CloseIcon />
        </IconButton>
      ) : null}
    </DialogTitle>
  );
};

export default function DialogReportGrow(props) {
  const classes = useStyles();
  const {
    title,
    headerText,
    headerSubText,
    listCategoriesReport,
    open,
    styleText,
    handleClose,
    growReport,
    setOpenSnackbar,
    setNoti,
    eventReport,
    recruitReport,
    courseReport,
    type,
    nameInfo
  } = props;
  const [loading, setLoading] = React.useState<any>('');
  const [verify, setVerify] = React.useState<any>(false);
  const [reportGrow, setReportGrow] = React.useState(false);
  const [checkReport, setCheckReport] = React.useState<any>(false);
  const handleReportGrow = async id => {
    try {
      let response;
      if (type === 'Course') {
        //khóa học dùng https://sn-marketplace.emso.vn/ nên gọi api khác
        response = await reportCourseApi({
          note: formik.values.note,
          report_category_id: formik.values.report_category_children
            ? formik.values.report_category_children?.id
            : formik.values.report_category_id?.id,
          entity_type: type,
          entity_id: id
        });
      } else {
        response = await postRepostGrow({
          note: formik.values.note,
          report_category_id: formik.values.report_category_children
            ? formik.values.report_category_children?.id
            : formik.values.report_category_id?.id,
          entity_type: type,
          entity_id: id
        });
      }

      if (response.status === 200) {
        setNoti &&
          setNoti({
            code: 200,
            message: 'Đã gửi phản hồi cho Admin.Cảm ơn vì sự đóng góp của bạn.'
          });
      }
    } catch (error) {
      setNoti &&
        setNoti({
          code: 400,
          message: 'Đã có lỗi xảy ra. Vui lòng thử lại'
        });
    } finally {
      handleClose();
      setOpenSnackbar && setOpenSnackbar(true);
    }
  };
  const validationSchema = Yup.object({
    note: Yup.string()
      .max(200, 'Tiêu đề báo cáo không vượt quá 200 ký tự')
      .min(3, 'Tiêu đề tối thiểu 3 kí tự')
      .transform(value => (typeof value === 'string' ? value.trim() : value))
      .required('Bạn chưa nhập tiêu đề')
  });
  const formik = useFormik({
    validationSchema: validationSchema,
    initialValues: {
      note: '',
      report_category_id: null as any,
      report_category_children: null as any
    },
    onSubmit: () => {
      try {
        if (
          growReport?.id ||
          eventReport?.id ||
          recruitReport?.id ||
          courseReport?.id
        ) {
          handleReportGrow(
            growReport?.id ??
              eventReport?.id ??
              recruitReport?.id ??
              courseReport?.id
          );
        }
      } catch (error) {
        console.log(error);
      }
    }
  });
  let fieldReport: any = [
    {
      field_type: 'textField',
      name: 'note',
      placeholder: `VD: Viết nội dung báo cáo ${nameInfo}...`,
      label: `Báo cáo ${nameInfo}`,
      descriptionLabel: 'Bắt buộc*',
      onChange: true
    },
    {
      field_type: 'autocomplete',
      name: 'report_category_id',
      options: listCategoriesReport?.filter((el: any) => el.text),
      multiple: false,
      placeholder: 'Vui lòng chọn mục báo cáo...',
      descriptionLabel: 'Bắt buộc*',
      label: 'Mục báo cáo'
    },
    {
      field_type:
        formik.values.report_category_id !== undefined &&
        formik?.values?.report_category_id?.children?.length > 0
          ? 'autocomplete'
          : null,
      name: 'course_category_subjects',
      options:
        formik?.values?.report_category_id !== undefined
          ? formik?.values?.report_category_id?.children
          : null,
      multiple: false,
      placeholder: 'Vui lòng chọn hạng mục báo cáo...',
      label: 'Hạng mục khác'
    }
  ];

  // React.useEffect(() => {

  // }, [reportGrow, growReport?.id]);

  React.useEffect(() => {
    if (formik.values.note && formik.values.report_category_id) {
      setCheckReport(true);
    } else {
      setCheckReport(false);
    }
  }, [JSON.stringify(formik.values)]);
  React.useEffect(() => {
    const isFormValid = !Object.keys(formik.errors).length && formik.dirty;
    setCheckReport(isFormValid);
  }, [formik.errors, formik.values, formik.dirty]);
  return (
    <>
      <BootstrapDialog
        onClose={() => {
          handleClose();
        }}
        aria-labelledby="customized-dialog-title"
        open={open}
        BackdropProps={modalBackdrop}
        maxWidth={'sm'}
      >
        <BootstrapDialogTitle
          id="customized-dialog-title"
          onClose={() => {
            handleClose();
          }}
        >
          <Typography
            style={{ fontWeight: 'bold', fontSize: 21 }}
            textAlign={'center'}
          >
            {title}
          </Typography>
        </BootstrapDialogTitle>
        <DialogContent
          dividers
          className={classes.root}
          style={{ overflow: 'hidden !important' }}
        >
          <Typography
            style={{
              fontSize: 20,
              fontWeight: 'bold',
              ...styleText
            }}
          >
            {headerText}
          </Typography>
          <Typography
            style={{
              fontSize: 16,
              ...styleText
            }}
          >
            {headerSubText}
          </Typography>
          <SocialFieldUpdate
            setVerify={setVerify}
            verify={verify}
            setLoading={setLoading}
            formik={formik}
            typeField="report"
            fieldUpdate={fieldReport}
            spacing={0}
          />
        </DialogContent>
        <ButtonInherit
          label="Gửi"
          style={{
            margin: '0 15px 10px',
            borderRadius: '10px',
            backgroundColor: checkReport && buttonColor.backgroundColor,
            color: checkReport && '#fff'
          }}
          disabled={!checkReport}
          action={() => {
            formik.handleSubmit();
            checkReport && setReportGrow(true);
          }}
        />
      </BootstrapDialog>
    </>
  );
}
