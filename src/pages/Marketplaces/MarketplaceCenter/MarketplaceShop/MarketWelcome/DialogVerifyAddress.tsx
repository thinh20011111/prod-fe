import CloseIcon from '@mui/icons-material/Close';
import Dialog from '@mui/material/Dialog';
import DialogActions from '@mui/material/DialogActions';
import DialogContent from '@mui/material/DialogContent';
import DialogTitle from '@mui/material/DialogTitle';
import IconButton from '@mui/material/IconButton';
import { styled } from '@mui/material/styles';
import * as React from 'react';
import ButtonInherit from 'src/components/Button/ButtonInherit';

import * as Yup from 'yup';

import { useFormik } from 'formik';
import { useSelector } from 'react-redux';
import {
  getListDistrictsApi,
  getListProvincesApi,
  getListWardsApi
} from 'src/apis/socialLocation';
import { addMonitoredKeywordPage } from 'src/apis/socialPages.api';
import SocialFieldUpdate from 'src/components/SocialFieldUpdate/SocialFieldUpdate';

const BootstrapDialog = styled(Dialog)(({ theme }) => ({
  '& .MuiDialogContent-root': {
    padding: theme.spacing(2)
  },
  '& .MuiDialogActions-root': {
    padding: theme.spacing(1)
  },
  '& .MuiPaper-root': {
    maxWidth: 680
  }
}));

const validationSchema = Yup.object({
  address: Yup.string()
    .min(5, 'Tối thiểu 5 kí tự')
    .trim()
    .max(250, 'Không được nhập quá 250 kí tự')
    .required('Địa chỉ không được để trống'),
  zip: Yup.string()
    .matches(/^\d+$/, 'Chỉ được nhập số, không được chứa khoảng trắng')
    .max(6, 'Mã zip không được dài hơn 6 kí tự')
    .min(6, 'Mã zip phải có ít nhất 6 kí tự')
    .required('Không được để trống')
    .nullable(),
  province: Yup.object()
    .shape({
      id: Yup.number().required('Chọn tỉnh/thành phố'),
      province_id: Yup.number(),
      province_name: Yup.string(),
      center_point: Yup.object()
        .shape({
          lat: Yup.number(),
          lng: Yup.number()
        })
        .nullable()
    })
    .nullable()
    .required('Tỉnh/thành phố không được để trống'),
  district: Yup.object()
    .shape({
      id: Yup.number(),
      district_id: Yup.number(),
      district_name: Yup.string()
    })
    .nullable()
    .required('Quận/huyện không được để trống'),
  ward: Yup.object()
    .shape({
      id: Yup.number(),
      // ward_code: Yup.number(),
      ward_name: Yup.string()
    })
    .nullable()
    .required('Phường/Xã không được để trống')
});

export default function DialogVerifyAddress({
  open,
  setOpen,
  getDetailPage,
  setNoti,
  setOpenSnackbar
}) {
  const [provinceOptions, setProvinceOptions] = React.useState<any>([]);
  const [districtOptions, setDistrictOptions] = React.useState<any>([]);
  const [wardOptions, setWardOptions] = React.useState<any>([]);
  const [isLoadingButton, setIsLoadingButton] = React.useState(false);

  const pageId = useSelector(
    (state: any) => state.productReducer?.productOwner?.page_owner_id
  );

  const handleClose = () => {
    setOpen(false);
  };

  const initialValues = {
    address: '',
    province: null,
    district: null,
    ward: null,
    zip: '',
    location: {
      lat: null,
      lng: null
    },
    no_place: false
  };

  const formik = useFormik<any>({
    initialValues,
    validationSchema,
    onSubmit: values => {
      handleSubmitVerifyAddress(values);
    }
  });

  const handleSubmitVerifyAddress = async values => {
    try {
      setIsLoadingButton(true);
      const { address, province, district, ward, location, no_place, zip } =
        formik.values;
      const res = await addMonitoredKeywordPage(pageId, {
        address: address,
        province_id: province?.id,
        district_id: district?.id,
        ward_id: ward?.id,
        'location[lat]': location?.lat,
        'location[lng]': location?.lng,
        zip: zip,
        no_place: no_place
      });
      if (res.status === 200) {
        getDetailPage();
        handleClose();
        setNoti({
          code: 200,
          message: ' Xác minh địa chỉ thành công'
        });
      }
    } catch (error: any) {
      setNoti({
        code: 400,
        message:
          error?.response?.data?.error ?? ' Xác minh địa chỉ không thành công'
      });
    } finally {
      setIsLoadingButton(false);
      setOpenSnackbar(true);
    }
  };

  let fieldUpdate: any = [
    {
      field_type: 'textField',
      name: 'address',
      label: 'Địa chỉ',
      placeholder: 'Nhập địa chỉ',
      descriptionLabel: 'Bắt buộc*'
    },
    {
      field_type: 'autocomplete',
      name: 'province',
      label: 'Tỉnh/Thành phố',
      options: provinceOptions,
      multiple: false,
      setOptions: setProvinceOptions,
      placeholder: 'Tỉnh/Thành phố',
      descriptionLabel: 'Bắt buộc*',
      span: 4
    },
    {
      field_type: 'autocomplete',
      name: 'district',
      label: 'Quận/Huyện',
      options: districtOptions,
      multiple: false,
      setOptions: setDistrictOptions,
      placeholder: 'Quận/Huyện',
      disabled: districtOptions.length === 0,
      descriptionLabel: 'Bắt buộc*',
      span: 4
    },
    {
      field_type: 'autocomplete',
      name: 'ward',
      label: 'Phường/Xã',
      options: wardOptions,
      multiple: false,
      setOptions: setWardOptions,
      placeholder: 'Phường/Xã',
      disabled: wardOptions.length === 0,
      descriptionLabel: 'Bắt buộc*',
      span: 4
    },
    {
      field_type: 'textField',
      name: 'zip',
      label: 'Mã ZIP',
      descriptionLabel: 'Bắt buộc*',
      placeholder: 'Mã bưu chính'
    },
    {
      field_type: 'map',
      name: 'location',
      label: 'Vị trí trên bản đồ',
      placeholder: 'Nhấp và kéo thả để đặt lại vị trí',
      style: {
        margin: '16px 0 0 16px'
      }
    },
    {
      field_type: 'radio',
      name: 'no_place',
      options: [
        {
          value: true,
          labelRadio: 'Trang của tôi không có vị trí'
        }
      ]
    }
  ];

  const getProvinces = async () => {
    let response = await getListProvincesApi();
    if (response.status === 200) {
      setProvinceOptions(response.data);
    }
  };

  const getDistricts = async id => {
    let response = await getListDistrictsApi(id);
    if (response.status === 200) {
      setDistrictOptions(response.data);
    }
  };

  const getWards = async id => {
    let response = await getListWardsApi(id);
    if (response.status === 200) {
      setWardOptions(response.data);
    }
  };

  React.useEffect(() => {
    getProvinces();
  }, [formik.values.province]);

  React.useEffect(() => {
    if (formik.values.province) {
      getDistricts(formik.values.province.id);
    }
  }, [formik.values.province]);

  React.useEffect(() => {
    if (formik.values.district) {
      getWards(formik.values.district.id);
    }
  }, [formik.values.district]);

  React.useEffect(() => {
    if (JSON.stringify(formik.values.province)) {
      formik.setFieldValue('location', {
        lat: formik.values.province?.center_point?.lat,
        lng: formik.values.province?.center_point?.lng
      });
    }

    if (
      formik.values.address ||
      formik.values.province ||
      (formik.values.location?.lat && formik.values.location?.lng)
    ) {
      formik.setFieldValue('no_place', false);
    } else {
      formik.setFieldValue('no_place', true);
    }
  }, [
    JSON.stringify(formik.values.province),
    JSON.stringify(formik.values.zip),
    JSON.stringify(formik.values.location),
    JSON.stringify(formik.values.address)
  ]);

  return (
    <div>
      <BootstrapDialog
        onClose={handleClose}
        aria-labelledby="customized-dialog-title"
        open={open}
      >
        <DialogTitle
          sx={{ m: 0, p: 2, textAlign: 'center' }}
          id="customized-dialog-title"
        >
          Xác minh địa chỉ
        </DialogTitle>
        <IconButton
          aria-label="close"
          onClick={handleClose}
          sx={{
            position: 'absolute',
            right: 8,
            top: 8,
            color: theme => theme.palette.grey[500]
          }}
        >
          <CloseIcon />
        </IconButton>
        <DialogContent dividers>
          <SocialFieldUpdate
            styleContainer={{
              marginLeft: '-8px !important'
            }}
            iconCheckPage={true}
            formik={formik}
            fieldUpdate={fieldUpdate}
          />
        </DialogContent>
        <DialogActions sx={{ p: '16px !important' }}>
          <ButtonInherit
            disabled={Object.keys(formik.errors).length > 0}
            label="Xác nhận"
            action={() => {
              formik.handleSubmit();
            }}
            style={{
              width: '150px',
              marginRight: '14px'
            }}
            loading={isLoadingButton}
          />
        </DialogActions>
      </BootstrapDialog>
    </div>
  );
}
