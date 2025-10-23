import { Grid, Typography } from '@mui/material';
import { useFormik } from 'formik';
import React from 'react';
import { nameRegExp, phoneRegExp } from 'src/constants/regex';
import * as Yup from 'yup';
import { updateInfoMe } from 'src/store/action/userAction';
import { useDispatch } from 'react-redux';
import ButtonInherit from 'src/components/Button/ButtonInherit';
import { verificationsUser } from 'src/apis/socialUser';
import { pageIdentityVerification } from 'src/apis/socialPages.api';
import SocialFieldUpdate from 'src/components/SocialFieldUpdate/SocialFieldUpdate';
import DialogEditMedia from 'src/components/Dialog/DialogCUPost/CUMenuUi/DialogEditMedia';

interface IdentityVerificationProps {
  meInfo: any;
  itemSelected: any;
  setOpenSnackbar: any;
  setNoti: any;
  indexSelect: number;
  listAllItemTurnOn: any;
  setListAllItemTurnOn: any;
}

const IdentityVerification: React.FC<IdentityVerificationProps> = ({
  meInfo,
  itemSelected,
  setNoti,
  setOpenSnackbar,
  indexSelect,
  listAllItemTurnOn,
  setListAllItemTurnOn
}) => {
  const [verify, setVerify] = React.useState<any>(false);
  const [files, setFiles] = React.useState<any>([]);
  const [openEditMedia, setOpenEditMedia] = React.useState(false);
  const [loadingVerification, setLoadingVerification] = React.useState(false);
  const [checkSendVerification, setCheckSendVerification] =
    React.useState(false);
  const dispatch = useDispatch();

  function removeAscent(str) {
    if (str === null || str === undefined) return str;
    str = str.toLowerCase();
    str = str.trim();
    str = str.replace(/à|á|ạ|ả|ã|â|ầ|ấ|ậ|ẩ|ẫ|ă|ằ|ắ|ặ|ẳ|ẵ/g, 'a');
    str = str.replace(/è|é|ẹ|ẻ|ẽ|ê|ề|ế|ệ|ể|ễ/g, 'e');
    str = str.replace(/ì|í|ị|ỉ|ĩ/g, 'i');
    str = str.replace(/ò|ó|ọ|ỏ|õ|ô|ồ|ố|ộ|ổ|ỗ|ơ|ờ|ớ|ợ|ở|ỡ/g, 'o');
    str = str.replace(/ù|ú|ụ|ủ|ũ|ư|ừ|ứ|ự|ử|ữ/g, 'u');
    str = str.replace(/ỳ|ý|ỵ|ỷ|ỹ/g, 'y');
    str = str.replace(/đ/g, 'd');
    return str;
  }
  const validationSchemaAccount = Yup.object().shape({
    name: Yup.string()
      .test('validateName', 'Tên không hợp lệ. Vui lòng nhập lại!!', value => {
        return nameRegExp.test(removeAscent(value));
      })
      .required('Không được để trống')
      .min(5, 'Tối thiếu là 5 ký tự')
      .max(30, 'Tối đa 30 ký tự')
      .nullable(),
    phone_number: Yup.string()
      .matches(phoneRegExp, 'Số điện thoại không hợp lệ.Vui lòng nhập lại!!')
      .typeError('Số điện thoại không hợp lệ.Vui lòng nhập lại!!')
      .min(10, 'Số điện thoại phải bằng 10 số')
      .max(10, 'Số điện thoại phải bằng 10 số')
      .required('Không được để trống')
      .nullable(),
    identity_verification_video: Yup.mixed()
      .required('Đang tải video...')
      .test('fileSize', 'Video không được quá 30s!', value => {
        if (!value?.file?.file?.meta?.original?.duration) {
          return true;
        }
        return value && value?.file?.file?.meta?.original?.duration <= 30;
      })
      .nullable()
  });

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

  const mediaVerification: any = [
    {
      field_type: 'textField',
      type_value: 'text',
      name: 'name',
      placeholder: 'Vui lòng nhập...',
      label: 'Họ và tên ',
      descriptionLabel: 'Bắt buộc*',
      onChange: true,
      defaultValue: meInfo?.status_identity_verification?.name,
      disabled: meInfo?.status_identity_verification?.status === 'approved'
    },
    {
      field_type: 'textField',
      type_value: 'phone',
      name: 'phone_number',
      placeholder: 'Vui lòng nhập...',
      label: 'Số điện thoại',
      descriptionLabel: 'Bắt buộc*',
      onChange: true,
      defaultValue: meInfo?.status_identity_verification?.phone_number,
      disabled: meInfo?.status_identity_verification?.status === 'approved'
    },
    {
      field_type: 'upload_media',
      name: 'identity_card_front',
      label: 'Ảnh CCCD (Mặt trước)',
      type: 'file_media',
      height: 200,
      descriptionLabel: 'Bắt buộc*',
      disableEditImageOrVideo:
        meInfo?.status_identity_verification?.status === 'approved' ||
        meInfo?.status_identity_verification?.status === 'pending',
      default_media: meInfo?.status_identity_verification?.identity_card_front
    },
    {
      field_type: 'upload_media',
      name: 'identity_card_back',
      label: 'Ảnh CCCD (Mặt sau)',
      type: 'file_media',
      height: 200,
      descriptionLabel: 'Bắt buộc*',
      disableEditImageOrVideo:
        meInfo?.status_identity_verification?.status === 'approved' ||
        meInfo?.status_identity_verification?.status === 'pending',
      default_media: meInfo?.status_identity_verification?.identity_card_back
    },
    {
      field_type: 'upload_media',
      name: 'identity_verification_video',
      label:
        'Video xác định danh tính (không quá 30 giây), Vui lòng quay trực tiếp gương mặt, đủ ánh sáng. Đọc rõ tên đúng với căn cước công dân',
      type: 'file',
      type_video: 'file_video_verification',
      height: 200,
      descriptionLabel: 'Bắt buộc*',
      disableEditImageOrVideo:
        meInfo?.status_identity_verification?.status === 'approved' ||
        meInfo?.status_identity_verification?.status === 'pending',
      default_media:
        meInfo?.status_identity_verification?.identity_verification_video
    }
  ];

  const [listFieldVerificationPage, setListFieldVerificationPage] =
    React.useState<any>();
  React.useEffect(() => {
    const data = [
      {
        field_type: 'upload_media',
        name: 'business_registration',
        label: 'Giấy phép ĐKKD hoặc CCCD, hộ chiếu',
        type: 'file_media',
        notSaveOldData: true, //save data when component no unmount
        height: 200,
        descriptionLabel: 'Bắt buộc*',
        disableEditImageOrVideo:
          itemSelected?.status_identity_verification?.status === 'approved' ||
          itemSelected?.status_identity_verification?.status === 'pending',
        default_media:
          itemSelected?.status_identity_verification?.business_registration
      },
      {
        field_type: 'textField',
        name: 'tax_code',
        placeholder: 'Mã số thuế',
        label: 'Mã số thuế',
        onChange: true,
        maxRows: 3,
        descriptionLabel: 'Bắt buộc*',
        disabled:
          itemSelected?.status_identity_verification?.status === 'approved' ||
          itemSelected?.status_identity_verification?.status === 'pending',
        defaultValue: itemSelected?.status_identity_verification?.tax_code || ''
      },
      {
        field_type: 'textField',
        name: 'company',
        placeholder: 'Tên chủ doanh nghiệp',
        label: 'Tên chủ doanh nghiệp',
        onChange: true,
        maxRows: 3,
        descriptionLabel: 'Bắt buộc*',
        disabled:
          itemSelected?.status_identity_verification?.status === 'approved' ||
          itemSelected?.status_identity_verification?.status === 'pending',
        defaultValue: itemSelected?.status_identity_verification?.company || ''
      }
    ];
    setListFieldVerificationPage(data);
  }, [itemSelected]);
  const formik = useFormik({
    validationSchema: !itemSelected?.page_relationship //is account
      ? validationSchemaAccount
      : validationSchemaPage,
    initialValues: {
      name: '',
      phone_number: '',
      identity_card_back: null as any,
      identity_card_front: null as any,
      identity_verification_video: null as any,
      tax_code: '' as any,
      company: '' as any,
      business_registration: null as any
    },
    onSubmit: () => {
      try {
        if (itemSelected?.status_identity_verification) {
          handleVerification('update');
        } else {
          handleVerification('create');
        }
      } catch (err) {
        console.log(err);
      }
    }
  });

  const handleVerification = async type => {
    try {
      let response;
      if (
        !itemSelected?.page_relationship ||
        itemSelected?.page_type === 'personal'
      ) {
        response = await verificationsUser(
          {
            name: formik.values.name,
            phone_number: formik.values.phone_number,
            identity_card_back: formik.values.identity_card_back
              ? {
                  file: formik.values.identity_card_back?.file,
                  id:
                    formik.values.identity_card_back?.id ??
                    formik.values.identity_card_back?.file.id,
                  show_url: formik.values.identity_card_back.show_url
                }
              : null,
            identity_card_front: formik.values.identity_card_front
              ? {
                  file: formik.values.identity_card_front?.file,
                  id:
                    formik.values.identity_card_front?.id ??
                    formik.values.identity_card_front?.file.id,
                  show_url: formik.values.identity_card_front.show_url
                }
              : null,
            identity_verification_video: formik.values
              .identity_verification_video
              ? {
                  file: formik.values.identity_verification_video?.file,
                  id:
                    formik.values.identity_verification_video?.id ??
                    formik.values.identity_verification_video?.file.id,
                  show_url: formik.values.identity_verification_video.show_url
                }
              : null
          },
          type
        );
      } else {
        response = await pageIdentityVerification(
          {
            tax_code: formik.values.tax_code,
            company: formik.values.company,
            business_registration_id: formik.values.business_registration
              ? {
                  file: formik.values.business_registration?.file,
                  id:
                    formik.values.business_registration?.id ??
                    formik.values.business_registration?.file.id,
                  show_url: formik.values.business_registration.show_url
                }
              : null,
            page_id: itemSelected?.id
          },
          type
        );
      }
      if (response.status === 200) {
        if (indexSelect) {
          listAllItemTurnOn[indexSelect].status_identity_verification = {
            status: 'pending',
            ...formik.values
          };
        } else {
          const data = { status_identity_verification: response.data };
          dispatch(updateInfoMe(data));
          listAllItemTurnOn[indexSelect].status_identity_verification = {
            status: 'pending'
          };
        }
        setListAllItemTurnOn(listAllItemTurnOn);
        setOpenSnackbar(true);
        setNoti({
          code: 200,
          message:
            'Bạn đã gửi xác minh  thành công, chúng tôi sẽ xem xét và sớm gửi thông báo đến bạn!'
        });
        setLoadingVerification(false);
      }
    } catch (err: any) {
      setOpenSnackbar(true);
      setLoadingVerification(false);
      setNoti({
        code: 400,
        message: err.response.status
          ? err.response.data.error
          : 'Gửi xác minh  thất bại.Vui lòng thử lại sau!'
      });
    }
  };
  React.useEffect(() => {
    if (
      itemSelected?.page_relationship?.role === 'admin' ||
      itemSelected?.page_relationship?.role === 'owner'
    ) {
      if (
        formik.values.business_registration ||
        itemSelected?.page_type === 'personal'
      ) {
        setCheckSendVerification(true);
      } else {
        setCheckSendVerification(false);
      }
    } else {
      if (
        formik.values.identity_card_back &&
        formik.values.identity_card_front &&
        formik.values.identity_verification_video &&
        Object.keys(formik.errors).length === 0
      ) {
        setCheckSendVerification(true);
      } else {
        setCheckSendVerification(false);
      }
    }
  }, [
    JSON.stringify(formik.values),
    JSON.stringify(formik.errors),
    JSON.stringify(itemSelected)
  ]);

  React.useEffect(() => {
    let tempData: any;
    if (
      meInfo?.status_identity_verification &&
      Object.keys(meInfo?.status_identity_verification).length > 0 &&
      meInfo?.status_identity_verification.id !== '' &&
      (!itemSelected?.page_relationship ||
        itemSelected?.page_type === 'personal')
    ) {
      tempData = {
        id: itemSelected?.id,
        name: meInfo?.status_identity_verification?.name
          ? meInfo?.status_identity_verification?.name
          : null,
        phone_number: meInfo?.status_identity_verification?.phone_number
          ? meInfo?.status_identity_verification?.phone_number
          : null,
        identity_card_back: meInfo?.status_identity_verification
          ?.identity_card_back
          ? meInfo?.status_identity_verification?.identity_card_back
          : null,
        identity_card_front: meInfo?.status_identity_verification
          ?.identity_card_front
          ? meInfo?.status_identity_verification?.identity_card_front
          : null,
        identity_verification_video: meInfo?.status_identity_verification
          ?.identity_verification_video
          ? meInfo?.status_identity_verification?.identity_verification_video
          : null
      };
    } else {
      tempData = {
        id: itemSelected?.id,
        tax_code: itemSelected?.status_identity_verification?.tax_code
          ? itemSelected?.status_identity_verification?.tax_code
          : null,
        company: itemSelected?.status_identity_verification?.company
          ? itemSelected?.status_identity_verification?.company
          : null,
        business_registration: itemSelected?.status_identity_verification
          ?.business_registration
          ? itemSelected?.status_identity_verification?.business_registration
          : null
      };
    }
    formik.setValues(tempData);
  }, [JSON.stringify(meInfo), JSON.stringify(itemSelected)]);
  return (
    <div>
      {itemSelected?.status_identity_verification?.status === 'rejected' && (
        <Grid
          sx={{
            maxWidth: '687px',
            color: '#d32f2f',
            borderRadius: '10px',
            padding: '8px 12px',
            border: '1px solid #d32f2f'
          }}
        >
          <Typography
            style={{
              wordWrap: 'break-word'
            }}
          >
            Yêu cầu xác minh của bạn đã bị từ chối do:{' '}
            {itemSelected?.status_identity_verification?.note}.Vui lòng cập nhật
            lại đầy đủ cả 3 file đính kèm mới khi gửi Yêu cầu xác minh lại
          </Typography>
        </Grid>
      )}

      <SocialFieldUpdate
        key={formik.values['id']}
        setVerify={setVerify}
        verify={verify}
        formik={formik}
        fieldUpdate={
          ['admin', 'owner'].includes(itemSelected?.page_relationship?.role) &&
          itemSelected?.page_type !== 'personal'
            ? listFieldVerificationPage
            : mediaVerification
        }
        spacing={0}
      />
      <div style={{ textAlign: 'end' }}>
        <ButtonInherit
          label={
            itemSelected?.status_identity_verification?.status === 'approved'
              ? 'Đã xác minh'
              : itemSelected?.status_identity_verification?.status === 'pending'
              ? 'Đang chờ xác minh'
              : 'Gửi phê duyệt'
          }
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
            !checkSendVerification ||
            ['pending', 'approved'].includes(
              itemSelected?.status_identity_verification?.status
            )
          }
        />
      </div>

      <DialogEditMedia
        files={files}
        setFiles={setFiles}
        open={openEditMedia}
        handleClose={() => setOpenEditMedia(false)}
      />
    </div>
  );
};

export default IdentityVerification;
