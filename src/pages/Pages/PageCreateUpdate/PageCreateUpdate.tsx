import { Alert, Box, Theme, Typography } from '@mui/material';
import { useTheme } from '@mui/material/styles';
import { makeStyles } from '@mui/styles';
import { useFormik } from 'formik';
import * as React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useHistory, useRouteMatch } from 'react-router-dom';
import {
  getListDistrictsApi,
  getListProvincesApi,
  getListWardsApi
} from 'src/apis/socialLocation';
import {
  getPageCategoriesApi,
  updatePageApi,
  validateUsernamePage
} from 'src/apis/socialPages.api';
import { getPageDetailReq } from 'src/store/action/socialPageAction';
import * as Yup from 'yup';

import SnackbarNotification from 'src/components/Snackbar/SnackbarSocial';
import SocialFieldUpdate from 'src/components/SocialFieldUpdate/SocialFieldUpdate';
import DialogConfirm from 'src/components/Dialog/DialogConfirm';

const useStyles = makeStyles((theme: Theme) => ({
  root: {
    padding: '15px 10px 20px 20px',
    borderRadius: 10,
    width: '100%',
    marginTop: 10
  }
}));

interface PageCreateUpdate {
  infoUpdate?: any;
  buttonUpdate?: any;
  update?: any;
  setDisabled?: React.Dispatch<React.SetStateAction<boolean>> | any;
  setLoadingButton?: React.Dispatch<React.SetStateAction<boolean>> | any;
  setUpdateSuccess?: React.Dispatch<React.SetStateAction<any>> | any;
  pageInfoBasic?: any;
}

const PageCreateUpdate: React.FC<PageCreateUpdate> = props => {
  const classes = useStyles();
  const dispatch = useDispatch();
  const history = useHistory();
  const match: any = useRouteMatch();
  const {
    infoUpdate,
    buttonUpdate,
    update,
    setDisabled,
    setLoadingButton,
    setUpdateSuccess,
    pageInfoBasic
  } = props;
  const theme = useTheme();
  const [categoriesOptions, setCategoriesOptions] = React.useState([] as any);
  const [provinceOptions, setProvinceOptions] = React.useState<any>([]);
  const [districtOptions, setDistrictOptions] = React.useState<any>([]);
  const [wardOptions, setWardOptions] = React.useState<any>([]);
  const [loading, setLoading] = React.useState<any>('');
  const [errorUsername, setErrorUsername] = React.useState<string>('');
  const [verify, setVerify] = React.useState<any>(false);
  let pageInfo = useSelector((state: any) => state?.pageReducer.info) || {};
  if (pageInfoBasic) pageInfo = pageInfoBasic;
  const [actionUpdate, setActionUpdate] = React.useState(false);
  const [openSnackbar, setOpenSnackbar] = React.useState(false);
  const [noti, setNoti] = React.useState<any>({
    code: 200,
    message: ''
  });
  const [openDialogChangeSuccessTitle, setOpenDialogChangeSuccessTitle] =
    React.useState<boolean>(false);

  const validationSchema = Yup.object({
    page_category_ids: Yup.array().max(3, 'Chỉ được chọn tối đa 3 hạng mục'),
    title: Yup.string()
      .test(
        'doesNotStartWithSpecialCharacter',
        'Ký tự đầu không được là ký tự đặc biệt',
        (value: any) => {
          const firstCharacter = value?.charAt(0);
          return !/[!@#$%^&*(),.?":{}|<> ]/.test(firstCharacter);
        }
      )
      .max(75, 'Tên trang không được quá 75 ký tự')
      .min(2, 'Tên trang tối thiểu là 2 kí tự')
      .nullable(),
    username: Yup.string()
      .max(50, 'Tên người dùng không được quá 50 ký tự')
      .min(2, 'Tên người dùng tối thiểu 2 ký tự')
      .matches(/^(?!.*\.\.)(?!.*\.$)[a-zA-Z0-9]+(\.[a-zA-Z0-9]+)*$/, {
        message: 'Tên người dùng chưa hợp lệ'
      })
      .nullable(),
    description: Yup.string()
      .max(255, 'Mô tả không được quá 255 ký tự')
      .nullable(),
    phone_number: Yup.string()
      .matches(/^[0-9]{10,11}$/, 'Số điện thoại không hợp lệ')
      .test('no-extra-digits', 'Số điện thoại chỉ gồm 10 số', value => {
        if (value) {
          return !/\d{11,}/.test(value);
        }
        return true;
      })
      .nullable(),
    email: Yup.string().email('email không hợp lệ').nullable(),
    impressum: Yup.string()
      .max(
        2000,
        'Tuyên bố quyền sở hữu và quyền tác giả không được quá 2000 ký tự'
      )
      .nullable(),
    products: Yup.string()
      .nullable()
      .max(2000, 'Sản phẩm không được quá 2000 ký tự')
      .nullable(),
    addition_information: Yup.string()
      .nullable()
      .max(50000, 'Thông tin bổ sung không được quá 50000 ký tự')
      .nullable(),
    policy_link: Yup.string()
      .matches(/(http:|https:)+[^\s]+[\w]/, 'Liên kết không hợp lệ')
      .nullable(),
    website: Yup.string().url('Vui lòng nhập một URL hợp lệ').nullable()
  });

  const handleUpdatePage = values => {
    try {
      setErrorUsername('');
      if (pageInfo.id) {
        let newData: any = {};

        if (
          !values.username ||
          (values.username &&
            pageInfo.username &&
            pageInfo.username === values.username)
        ) {
          if (pageInfo.username && !values.username) {
            setErrorUsername(
              'Trang phải có tên người dùng, vui lòng nhập tên người dùng cho Trang'
            );
          }
          newData = { ...values };

          if (
            !['mon', 'tue', 'wed', 'thu', 'fri', 'sat', 'sun']
              .map(el => newData.schedule[el])
              .find(el =>
                el.find(
                  item =>
                    (!item.open && item.close) || (item.open && !item.close)
                )
              )
          ) {
            if (
              JSON.stringify(pageInfo.schedule) ===
              JSON.stringify(values.schedule)
            ) {
              let tempData = newData;
              newData = { ...tempData, schedule: null };
            }
            updatePageAction({
              ...newData,
              page_category_ids: values.page_category_ids
                ? values.page_category_ids.map((el: any) => el.id)
                : []
            });
          }
        } else {
          newData = values;
          checkValidateUsernamePage({
            ...newData,
            page_category_ids: values.page_category_ids
              ? values.page_category_ids.map((el: any) => el.id)
              : []
          });
        }
      }
      setLoading('');
    } catch (e) {
      console.log(e);
    }
  };

  const formik = useFormik({
    validationSchema: validationSchema,
    initialValues: {
      title: '',
      username: '',
      description: '',
      page_category_ids: [],
      location: null as any,
      address: '',
      // province: null as any,
      new_title: '',
      zip: '',
      no_place: false,
      email: '',
      phone_number: '',
      website: '',
      policy_link: '',
      impressum: '',
      products: '',
      addition_information: '',
      hours_type: '',
      temporary_hours_status: '',
      schedule: null,
      province: null as any,
      district: null as any,
      ward: null as any
    },
    onSubmit: values => {
      try {
        handleUpdatePage(values);
      } catch (e) {
        console.log(e);
      }
    }
  });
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

  const updatePageAction = async data => {
    try {
      let newData: any = null;
      if (
        JSON.stringify(data?.schedule) === JSON.stringify(pageInfo.schedule)
      ) {
        newData = { ...data, schedule: null };
      } else {
        newData = data;
      }

      let response: any = await updatePageApi(pageInfo.id, newData);
      if (response.status === 200) {
        if (update) {
          setUpdateSuccess(true);
        }
        if (data.updateUsername) {
          let { key } = match.params;
          history.push(
            key
              ? `/page/${response.data.username}/${key}`
              : `/page/${response.data.username}`
          );
        }
        if (response.data === 'Yêu cầu thay đổi tên thành công!') {
          setOpenDialogChangeSuccessTitle(true);
        }
        dispatch(getPageDetailReq(pageInfo.id));
        setLoading('');
        setActionUpdate(false);
        if (setDisabled !== undefined) {
          setDisabled(false);
        }
      }

      if (setLoadingButton !== undefined) {
        setLoadingButton(false);
      }
    } catch (error: any) {
      setOpenSnackbar(true);
      setNoti({
        code: error?.response?.status,
        message:
          error?.response?.data?.error ??
          'Xảy ra lỗi trong quá trình cập nhật.Vui lòng thử lại sau!'
      });
    }
  };

  const checkValidateUsernamePage = async (data: any) => {
    try {
      let response: any = await validateUsernamePage({
        username: formik.values.username
      });
      if (response.status === 200 && response.data.success) {
        setVerify(true);
        if (!buttonUpdate) {
          updatePageAction({ ...data, updateUsername: true });
        } else {
          if (setDisabled !== undefined) {
            setDisabled(true);
          }
          setLoading('');
        }
      }
    } catch (error: any) {
      setErrorUsername(error.response.data.error);
    }
  };

  const fetchCategoriesPage = async keyword => {
    let response = await getPageCategoriesApi(keyword);
    setCategoriesOptions(response.data);
  };

  React.useEffect(() => {
    if (pageInfo && Object.keys(pageInfo).length) {
      let dataPage: any = {
        title: pageInfo.title,
        username: pageInfo.username,
        description: pageInfo.description,
        page_category_ids: pageInfo.page_categories || [],
        email: pageInfo.email,
        phone_number: pageInfo.phone_number,
        no_place: pageInfo.location ? false : true,
        zip: pageInfo.zip || null,
        province: pageInfo.province || null,
        district: pageInfo.district || null,
        ward: pageInfo.ward || null,
        address: pageInfo.address || null,
        location: pageInfo.location || [],
        website: pageInfo.website,
        policy_link: pageInfo.policy_link,
        impressum: pageInfo.impressum,
        products: pageInfo.products,
        addition_information: pageInfo.addition_information,
        hours_type: pageInfo.hours_type,
        temporary_hours_status: pageInfo.temporary_hours_status,
        new_title: pageInfo?.account_approve?.new_title,
        schedule:
          pageInfo.schedule !== null &&
          JSON.stringify(pageInfo.schedule) !== JSON.stringify({})
            ? pageInfo.schedule
            : {
                mon: [{ open: null, close: null }],
                tue: [{ open: null, close: null }],
                wed: [{ open: null, close: null }],
                thu: [{ open: null, close: null }],
                fri: [{ open: null, close: null }],
                sat: [{ open: null, close: null }],
                sun: [{ open: null, close: null }]
              }
      };

      setCategoriesOptions(
        pageInfo?.page_categories?.length ? pageInfo.page_categories : []
      );
      formik.setValues(dataPage);
    }
  }, [JSON.stringify(pageInfo)]);

  React.useEffect(() => {
    getProvinces();
  }, []);

  React.useEffect(() => {
    if (formik.values.province) {
      setActionUpdate(false);
      getDistricts(formik.values.province.id);
    }
  }, [formik.values?.province?.id]);

  React.useEffect(() => {
    if (formik.values.district) {
      getWards(formik.values.district.id);
    }
  }, [formik.values?.district?.id]);

  React.useEffect(() => {
    if (update) {
      updatePageAction({
        ...formik.values,
        page_category_ids: formik.values?.page_category_ids
          ? formik.values.page_category_ids.map((el: any) => el.id)
          : []
      });
    }
  }, [update]);

  React.useEffect(() => {
    if (formik.values && actionUpdate) {
      formik.handleSubmit();
    }
  }, [JSON.stringify(formik.values)]);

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

  React.useEffect(() => {
    return () => {
      dispatch(getPageDetailReq(pageInfo.id));
    };
  }, []);

  let fieldUpdate: any = [
    {
      field_type: 'textField',
      name: 'title',
      label: 'Tên trang',
      placeholder: 'Nhập tên trang',
      disabled:
        (pageInfo?.page_relationship?.role !== 'owner' &&
          pageInfo?.page_relationship?.role !== 'admin') ||
        pageInfo?.account_approve?.new_title,
      defaultValue: (formik?.values.new_title || formik?.values.title) ?? '',
      helpText:
        'Tên Trang của bạn phải thể hiện đúng nội dung của Trang. Chúng tôi xem xét việc đổi tên để bảo vệ thông tin nhận dạng của doanh nghiệp, thương hiệu và tổ chức mà Trang EMSO đại diện.'
    },

    {
      field_type: 'textField',
      name: 'username',
      label: 'Tên người dùng',
      placeholder: 'Tên người dùng',
      helpText:
        'Mọi người có thể tìm thấy Trang của bạn dễ dàng hơn khi bạn có tên người dùng là duy nhất.',
      errorText: errorUsername,
      verify: true,
      descriptionTitle:
        'Mọi người sẽ tìm thấy Trang của bạn trong tìm kiếm dễ dàng hơn khi Trang có tên người dùng duy nhất. Các trang có tên người dùng cũng có thể tạo URL tùy chỉnh cho phép mọi người truy cập nhanh và nhắn tin cho các trang đó.',
      styleDescriptionTitle: {
        fontSize: '15px',
        textAlign: 'justify',
        textJustify: 'auto'
      },
      avatar: pageInfo?.avatar_media,
      title: pageInfo?.title,
      show: !!infoUpdate,
      nameInput: 'Tên người dùng',
      defaultValue: formik.values.username ?? ''
    },
    {
      field_type: 'textField',
      name: 'description',
      label: 'Mô tả',
      placeholder: 'Thêm mô tả ngắn',
      helpText:
        'Tóm tắt ngắn gọn về trang của bạn, không quá 3000 ký tự. Bạn có thể tóm tắt ngắn gọn về trang này hoặc giới thiệu về dịch vụ của mình. Như vậy, mọi người sẽ thường xuyên khám phá doanh nghiệp của bạn trên EMSO ',
      rows: 4,
      defaultValue: formik.values.description ?? ''
    },
    {
      field_type: 'autocomplete',
      name: 'page_category_ids',
      label: 'Hạng mục',
      options: categoriesOptions,
      multiple: true,
      limitsTag: 3,
      setOptions: setCategoriesOptions,
      fetchData: fetchCategoriesPage,
      search: true,
      placeholder: 'Nhập để tìm kiếm hạng mục ',
      helpText:
        'Giúp mọi người tìm thấy Trang của bạn bằng cách chọn hạng mục đại diện cho Trang của bạn.\nDựa trên hạng mục chính xác, EMSO có thể hiển thị doanh nghiệp của bạn với đúng người, đúng thời điểm để doanh nghiệp tiếp cận đối tượng tích cực tương tác hơn.'
    },
    {
      field_type: 'textField',
      name: 'phone_number',
      label: 'Số điện thoại',
      placeholder: 'Số điện thoại',
      helpText:
        'Khi bạn thêm số điện thoại, khách hàng tiềm năng có thể liên hệ với bạn dễ dàng hơn.',
      defaultValue: formik.values.phone_number ?? ''
    },
    {
      field_type: 'textField',
      name: 'email',
      label: 'Email',
      placeholder: 'Email',
      helpText:
        'Khi bạn thêm email, khách hàng tiềm năng có thể liên hệ với bạn dễ dàng hơn.',
      defaultValue: formik.values.email ?? ''
    },
    {
      field_type: 'textField',
      name: 'website',
      label: 'Trang Web',
      placeholder: 'Nhập trang Web',
      helpText:
        'Khi bạn thêm website, khách hàng tiềm năng có thể liên hệ với bạn dễ dàng hơn.',
      defaultValue: formik.values.website ?? ''
    },
    {
      field_type: 'textField',
      name: 'address',
      label: 'Địa chỉ',
      placeholder: 'Nhập địa chỉ',
      defaultValue: formik.values.address ?? ''
    },
    {
      field_type: 'autocomplete',
      name: 'province',
      label: 'Tỉnh/Thành phố',
      options: provinceOptions,
      multiple: false,
      setOptions: setProvinceOptions,
      placeholder: 'Tỉnh/Thành phố',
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
      span: 4
    },
    {
      field_type: 'textField',
      name: 'zip',
      label: 'Mã ZIP',
      placeholder: 'Mã bưu chính',
      defaultValue: formik.values.zip ?? ''
    },
    {
      field_type: 'map',
      name: 'location',
      label: 'Vị trí trên bản đồ',
      placeholder: 'Nhấp và kéo thả để đặt lại vị trí'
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
    },
    {
      field_type: 'radio',
      name: 'hours_type',
      label: 'Giờ mở cửa',
      options: [
        {
          value: 'NO_HOURS_AVAILABLE',
          labelRadio: 'Không có giờ làm việc',
          helpText:
            'Khách truy cập sẽ không nhìn thấy giờ làm việc trên trang này'
        },
        {
          value: 'ALWAYS_OPEN',
          labelRadio: 'Luôn mở cửa',
          helpText: 'Ví dụ: Công viên, bãi biển, đường phố'
        },
        {
          value: 'CLOSED',
          labelRadio: 'Đóng cửa vĩnh viễn',
          helpText: 'Doanh nghiệp này đã đóng cửa vĩnh viễn'
        },
        {
          value: 'WEEKLY',
          labelRadio: 'Mở cửa vào khung giờ đã chọn',
          helpText: 'Tự nhập giờ mở cửa'
        }
      ],
      styleFormControl: {
        backgroundColor: theme.palette.mode === 'light' ? '#d1e4fc' : '#373d43',
        borderRadius: '8px',
        padding: '10px 12px'
      }
    },
    {
      field_type: formik.values.hours_type === 'WEEKLY' ? 'dateRange' : null,
      name: 'schedule',
      label: 'Khung giờ mở cửa',
      type: 'weekly'
    },
     pageInfo?.hours_type !== 'CLOSED' &&
    {
      field_type: 'radio',
      name: 'temporary_hours_status',
      label: 'Thay đổi tạm thời về dịch vụ',
      options: [
        {
          value: 'TEMPORARILY_CLOSED',
          labelRadio: 'Tạm đóng cửa',
          helpText:
            'Doanh nghiệp này đang đóng cửa nhưng sẽ mở lại trong tương lai.'
        },
        {
          value: 'OPERATING_AS_USUAL',
          labelRadio: 'Hoạt động như bình thường',
          helpText:
            'Doanh nghiệp này không có thay đổi tạm thời nào về dịch vụ.'
        }
      ]
    },
    {
      field_type: 'textField',
      name: 'policy_link',
      label: 'Chính sách quyền riêng tư',
      placeholder: 'Chính sách quyền riêng tư',
      helpText:
        'Hãy chắc chắn rằng các liên kết đều bắt đầu bằng "http://" hoặc "https://"',
      defaultValue: formik.values.policy_link ?? ''
    },
    {
      field_type: 'textField',
      name: 'impressum',
      label: 'Tuyên bố quyền sở hữu và quyền tác giả',
      placeholder: 'Tuyên bố quyền sở hữu và quyền tác giả',
      helpText:
        'Đây là một trường tùy chọn. Một số quốc gia có thể yêu cầu các doanh nghiệp đưa tuyên bố quyền sở hữu vào sự hiện diện trên web của họ. Giới hạn 2.000 ký tự',
      rows: 4,
      defaultValue: formik.values.impressum ?? ''
    },
    // {
    //   field_type: 'textField',
    //   name: 'products',
    //   label: 'Sản phẩm',
    //   placeholder: 'Sản phẩm',
    //   helpText:
    //     'Đây là trường không bắt buộc. Hãy liệt kê danh sách những sản phẩm mà doanh nghiệp của bạn cung cấp ở đây. Tối đa 2.000 ký tự',
    //   rows: 4,
    //   defaultValue: formik.values.products ?? ''
    // },
    {
      field_type: 'textField',
      name: 'addition_information',
      label: 'Thông tin bổ sung',
      placeholder: 'Thông tin bổ sung',
      helpText: 'Thông tin bổ sung về trang của bạn. Tối đa 50.000 ký tự',
      rows: 4,
      defaultValue: formik.values.addition_information ?? ''
    }
  ].filter(Boolean);

  return (
    <Box
      className={classes.root}
      sx={{
        minWidth: infoUpdate ? '520px' : '640px',
        width: infoUpdate ? '100%' : '640px',
        marginTop: infoUpdate ? '-20px' : '2px'
      }}
    >
      {pageInfo?.request_change_title_page?.note_admin && (
        <Alert
          severity="warning"
          sx={{
            '& .MuiAlert-icon': {
              fontSize: 25
            }
          }}
        >
          Yêu cầu đổi tên của bạn bị từ chối vì:
          {` ${pageInfo?.request_change_title_page?.note_admin}`}. Bạn cần cập
          nhật một tên khác và gửi lại yêu cầu cho EMSO nếu vẫn muốn đổi tên
          trang.
        </Alert>
      )}
      <SocialFieldUpdate
        iconCheckPage={true}
        setVerify={setVerify}
        verify={verify}
        loading={loading}
        setLoading={setLoading}
        formik={formik}
        fieldUpdate={fieldUpdate}
        infoUpdate={infoUpdate}
        setActionUpdate={setActionUpdate}
      />
      <SnackbarNotification
        open={openSnackbar}
        setOpen={setOpenSnackbar}
        code={noti?.code}
        message={noti?.message}
      />
      <DialogConfirm
        open={openDialogChangeSuccessTitle}
        handleClose={() => setOpenDialogChangeSuccessTitle(false)}
        title="Thông báo"
        alignText="center"
        contentDialog={
          <Typography>
            Yêu cầu đổi tên của bạn đã được gửi tới EMSO để xử lý. Vui lòng chờ
            kết quả phản hồi từ EMSO.
          </Typography>
        }
      />
    </Box>
  );
};

export default PageCreateUpdate;
