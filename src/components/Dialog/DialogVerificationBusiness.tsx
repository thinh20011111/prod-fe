import CloseIcon from '@mui/icons-material/Close';
import {
  Chip,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  IconButton,
  Typography
} from '@mui/material';
import { styled } from '@mui/material/styles';
import { useFormik } from 'formik';
import * as React from 'react';
import { pageIdentityVerification } from 'src/apis/socialPages.api';

import ButtonInherit from 'src/components/Button/ButtonInherit';
import { modalBackdrop, WebkitScrollbarRGB } from 'src/constants/styles';
import * as Yup from 'yup';
import SocialFieldUpdate from '../SocialFieldUpdate/SocialFieldUpdate';

const BootstrapDialog = styled(Dialog)(({ theme }) => ({
  '& .MuiDialogContent-root': {
    ...WebkitScrollbarRGB({}),
    padding: '8px 24px',
    border: '1px 0 1px 0 solid rgba(0, 0, 0, 0.12)'
  },
  '& .MuiPaper-root': {
    width: 600,
    borderRadius: '8px'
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

export default function DialogVerificationBusiness(props) {
  const {
    open,
    setOpen,
    setNoti,
    setOpenSnackbar,
    pageId,
    getDetailPage,
    detailPage
  } = props;

  const [verify, setVerify] = React.useState<any>(false);
  const [loadingVerification, setLoadingVerification] = React.useState(false);

  const validationSchemaPage = Yup.object().shape({
    tax_code: Yup.string()
      .required('Không được để trống')
      .max(13, 'Tối đa 13 ký tự')
      .matches(/^\d+$/, 'Chỉ được nhập số')
      .nullable(),

    company: Yup.string()
      .required('Không được để trống')
      .min(5, 'Tối thiểu 5 ký tự')
      .max(100, 'Tối đa 100 ký tự')
      .nullable()
  });
  React.useEffect(() => {
    if (detailPage.status_identity_verification) {
      formik.setFieldValue(
        'tax_code',
        detailPage.status_identity_verification.tax_code
      );
      formik.setFieldValue(
        'company',
        detailPage.status_identity_verification.company
      );
      formik.setFieldValue(
        'business_registration_id',
        detailPage.status_identity_verification.business_registration
      );
    }
  }, [detailPage]);

  const formik = useFormik({
    validationSchema: validationSchemaPage,
    initialValues: {
      tax_code: '' as any,
      company: '' as any,
      business_registration_id: null as any
    },
    onSubmit: async values => {
      try {
        const response = await pageIdentityVerification(
          {
            tax_code: values.tax_code,
            company: values.company,
            business_registration_id: formik.values.business_registration_id
              ? {
                  file: formik.values.business_registration_id?.file,
                  id:
                    formik.values.business_registration_id?.id ??
                    formik.values.business_registration_id?.file.id,
                  show_url: formik.values.business_registration_id.show_url
                }
              : null,
            page_id: pageId
          },
          detailPage?.status_identity_verification ? 'update' : 'create'
        );
        if (response.status === 200) {
          getDetailPage();
          setOpenSnackbar(true);
          setNoti({
            code: 200,
            message:
              'Bạn đã gửi xác minh thành công, chúng tôi sẽ xem xét và sớm gửi thông báo đến bạn!'
          });
          setOpen(false);
          setLoadingVerification(false);
        }
      } catch (err: any) {
        setOpenSnackbar(true);
        setOpen(false);
        setLoadingVerification(false);
        setNoti({
          code: 400,
          message: err.response.status
            ? err.response.data.error
            : 'Gửi xác minh  thất bại.Vui lòng thử lại sau!'
        });
      }
    }
  });

  const listFieldVerificationPage: any = [
    {
      field_type: 'upload_media',
      name: 'business_registration_id',
      label: 'Giấy phép ĐKKD hoặc CCCD, hộ chiếu',
      type: 'file_media',
      height: 200,
      descriptionLabel: 'Bắt buộc*',
      default_media: formik.values.business_registration_id
    },
    {
      field_type: 'textField',
      name: 'tax_code',
      placeholder: 'Mã số thuế',
      label: 'Mã số thuế',
      onChange: true,
      maxRows: 3,
      defaultValue: formik.values.tax_code
    },
    {
      field_type: 'textField',
      name: 'company',
      placeholder: 'Tên chủ doanh nghiệp',
      label: 'Tên chủ doanh nghiệp',
      onChange: true,
      maxRows: 3,
      defaultValue: formik.values.company
    }
  ];

  const handleClose = () => {
    setOpen(false);
  };

  return (
    <BootstrapDialog
      onClose={handleClose}
      aria-labelledby="customized-dialog-title"
      open={open}
      fullWidth
      BackdropProps={modalBackdrop}
    >
      <BootstrapDialogTitle id="customized-dialog-title" onClose={handleClose}>
        <Typography
          style={{ fontWeight: 'bold', fontSize: 20 }}
          textAlign={'center'}
        >
          Xác minh doanh nghiệp
        </Typography>
      </BootstrapDialogTitle>

      <DialogContent
        dividers
        sx={{
          display: 'flex',
          flexDirection: 'column',
          padding: 0,
          maxHeight: '100vh'
        }}
      >
        {detailPage?.status_identity_verification?.status === 'rejected' && (
          <Chip
            sx={{
              borderRadius: '4px',
              justifyContent: 'start',
              fontSize: '16px',
              margin: '10px 0'
            }}
            color="error"
            variant="outlined"
            label={`Lý do bị từ chối: ${detailPage?.status_identity_verification?.note}`}
          />
        )}

        <SocialFieldUpdate
          key={detailPage.id}
          setVerify={setVerify}
          verify={verify}
          formik={formik}
          fieldUpdate={listFieldVerificationPage}
          spacing={0}
        />
      </DialogContent>
      <DialogActions sx={{ justifyContent: 'end', p: 2 }}>
        <ButtonInherit
          label="Gửi phê duyệt"
          style={{ marginRight: '0px' }}
          styleText={{
            whiteSpace: 'nowrap',
            padding: '0px 16px'
          }}
          action={() => {
            formik.handleSubmit();
            setLoadingVerification(true);
          }}
          loading={loadingVerification}
          disabled={
            !formik.isValid ||
            !formik.dirty ||
            !formik.values.company ||
            !formik.values.tax_code ||
            !formik.values.business_registration_id
          }
        />
      </DialogActions>
    </BootstrapDialog>
  );
}
