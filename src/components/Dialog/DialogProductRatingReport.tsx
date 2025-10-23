import * as React from 'react';
import {
  Box,
  Dialog,
  DialogActions,
  DialogContent,
  FormControlLabel,
  Radio,
  RadioGroup,
  Typography,
  styled
} from '@mui/material';
import { useFormik } from 'formik';
import ButtonInherit from 'src/components/Button/ButtonInherit';
import * as yup from 'yup';
import { createStyles, makeStyles } from '@mui/styles';
import { buttonColor } from 'src/constants/styles';
import { reportProductRating } from 'src/apis/socialMarketplace.api';
import { useDispatch } from 'react-redux';
import { notiSharePost } from 'src/store/action/socialPostAction';

const BootstrapDialog = styled(Dialog)(({ theme }) => ({
  '& .MuiDialogContent-root': {
    padding: theme.spacing(2)
  },
  '& .MuiDialogActions-root': {
    padding: theme.spacing(1)
  }
}));

const CustomRadio = styled(Radio)({
  '&.MuiRadio-root.Mui-checked': {
    color: buttonColor.newBackgroundColor
  }
});

const useStyles = makeStyles(
  (theme: any) =>
    createStyles({
      wrapContentBox: {
        padding: '0px 30px'
      },
      wrapContentContainer: {
        marginTop: '20px'
      },
      wrapChooseReason: {
        margin: '15px 0 15px 0 '
      }
    }),
  { index: 1 }
);

const DialogProductRatingReport = props => {
  const { open, setOpen, listReasons, ratingSelected } = props;
  const [loading, setLoading] = React.useState(false);
  const classes = useStyles();
  const dispatch = useDispatch();
  const validationSchema = yup.object().shape({
    report_reason_id: yup.number().min(1, `Lý do không được bỏ trống`)
  });

  const formik = useFormik({
    initialValues: {
      report_reason_id: 0,
      product_rating_id: ratingSelected.id
    },
    validationSchema,
    onSubmit: values => {
      handleReport(values);
    }
  });

  const handleReport = async values => {
    setLoading(true);
    try {
      const res = await reportProductRating(values);
      if (res.status === 200) {
        dispatch(
          notiSharePost({
            code: 200,
            msg: 'Gửi báo cáo thành công!'
          })
        );
        handleClose();
      }
    } catch (error: any) {
      dispatch(
        notiSharePost({
          code: 400,
          msg: 'Đã có lỗi xảy ra. Vui lòng thử lại sau!'
        })
      );
    } finally {
      setLoading(false);
    }
  };

  const handleClose = () => {
    setOpen(false);
  };

  const handleChange = e => {
    formik.setFieldValue('report_reason_id', e.target.value);
  };

  const renderError = (formik, field: any) => {
    if (
      (field === 'images' && formik.errors.images) ||
      (formik.touched?.[field] && formik.errors[field])
    ) {
      return (
        <Typography fontSize={13} mt="8px" color="red">
          {formik.errors[field]}
        </Typography>
      );
    }
  };

  return (
    <BootstrapDialog
      onClose={handleClose}
      aria-labelledby="customized-dialog-title"
      open={open}
    >
      <DialogContent dividers>
        <Typography fontSize={26}>Báo cáo đánh giá này</Typography>
        <Box className={classes.wrapContentContainer}>
          <Box className={classes.wrapChooseReason}>
            <Typography fontSize={15} fontWeight={400}>
              Vui lòng chọn lý do báo cáo
            </Typography>
          </Box>
          <RadioGroup
            aria-labelledby="demo-controlled-radio-buttons-group"
            name="controlled-radio-buttons-group"
            value={formik.values.report_reason_id}
            onChange={e => handleChange(e)}
          >
            {listReasons.map(reason => (
              <FormControlLabel
                value={reason.id}
                key={reason.id}
                control={<CustomRadio />}
                label={<Typography fontSize={15}>{reason.text}</Typography>}
              />
            ))}
            {renderError(formik, 'report_reason_id')}
          </RadioGroup>
        </Box>
      </DialogContent>
      <DialogActions>
        <ButtonInherit
          disabled={loading}
          label={<Typography style={{ fontWeight: 500 }}>Gửi</Typography>}
          style={{
            padding: '4px 20px',
            backgroundColor: buttonColor.newBackgroundColor,
            color: '#fff',
            cursor: 'pointer'
          }}
          action={() => formik.submitForm()}
        />
      </DialogActions>
    </BootstrapDialog>
  );
};

export default DialogProductRatingReport;
