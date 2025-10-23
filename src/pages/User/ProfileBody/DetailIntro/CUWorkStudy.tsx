import {
  Box,
  Divider,
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
  Theme,
  Typography
} from '@mui/material';
import { makeStyles } from '@mui/styles';
import { useFormik } from 'formik';
import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useHistory } from 'react-router-dom';
import { createUpdatePostApi } from 'src/apis/socialPost.api';
import {
  deleteLifeEventAccount,
  updateLifeEventAccount
} from 'src/apis/socialUser';
import { convertISO8086toLDate } from 'src/common/string';
import ButtonInherit from 'src/components/Button/ButtonInherit';
import DialogConfirm from 'src/components/Dialog/DialogConfirm';
import DialogConfirmDelete from 'src/components/Dialog/DialogConfirmDelete';
import MenuAction from 'src/components/Menu';
import NameSocial from 'src/components/ProfileCardImage/NameSocial';
import SocialFieldUpdate from 'src/components/SocialFieldUpdate/SocialFieldUpdate';
import Visibility from 'src/components/Visibility';
import { listVisibility } from 'src/constants/common';
import { buttonColor } from 'src/constants/styles';
import { getListLifeEventsRes } from 'src/store/action/socialUserAction';
import * as Yup from 'yup';

const useStyles = makeStyles((theme: Theme) => ({
  title: {
    fontWeight: '500 !important',
    fontSize: '17px !important'
  },
  wrapContent: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    margin: 12,
    '& i': {
      fontSize: '20px !important'
    }
  },
  wrapText: {
    fontSize: '15px !important',

    fontWeight: '500 !important'
  },
  wrapContentIcon: {
    display: 'flex',
    alignItems: 'center',
    '& i': {
      color: theme.palette.mode === 'dark' ? '#b8b8b8' : '#65676b',
      width: 24
    }
  },
  wrapAddAction: {
    display: 'flex',
    color: buttonColor.backgroundColor,
    alignItems: 'center',
    padding: '10px 10px 0px 10px',
    '&:hover': {
      cursor: 'pointer'
    }
  },
  iconButton: {
    '&:hover': {
      cursor: 'pointer'
    },
    '& i': {
      color: '#65676b'
    }
  },
  wrapSubText: {
    fontSize: '13px !important',
    color: theme.palette.mode === 'dark' ? '#b8b8b8' : '#65676b'
  },
  textField: {
    width: '100%',
    marginBottom: '15px !important'
  },
  textBold: {
    fontSize: '15px !important',
    fontWeight: '500 !important'
  },
  actionEvent: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'flex-end'
  },
  timeEvent: {
    display: 'flex',
    alignItems: 'center',
    width: 330,
    marginTop: '10px'
  },
  actionButton: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: '10px'
  },
  datePicker: {
    marginTop: '10px'
  },
  iconAction: {
    paddingLeft: '10px',
    display: 'flex',
    alignItems: 'center'
  },
  anyAction: {
    width: '35px',
    height: '35px',
    borderRadius: '50%',
    backgroundColor: '#cccccc40',
    textAlign: 'center',
    padding: '6px 0px',
    cursor: 'pointer'
  },
  lineClamp: {
    display: '-webkit-box',
    WebkitLineClamp: '3',
    WebkitBoxOrient: 'vertical',
    overflow: 'hidden',
    wordBreak: 'break-all'
  },
  ButtonVisibility: {
    backgroundColor:
      theme.palette.mode === 'dark'
        ? 'rgb(75, 75, 75) !important'
        : ' rgb(228, 230, 235) !important',
    color:
      theme.palette.mode === 'dark'
        ? 'rgb(228, 230, 234) !important'
        : 'rgb(11, 11, 11) !important',
    '&:hover': {
      backgroundColor:
        theme.palette.mode === 'dark'
          ? '#424648 !important'
          : ' #e5f0f4 !important'
    }
  }
}));

interface Props {
  userInfo?: any;
  getListPages?: any;
  fetchListLocation?: any;
  listCity?: any;
  setListCity?: React.Dispatch<React.SetStateAction<any>>;
  listSchool?: any;
  setListSchool?: React.Dispatch<React.SetStateAction<any>>;
  locationOptions?: any;
  listInfoOverview?: any;
  classify?: any;
  loadingAuto?: boolean;
  setLoadingAuto?: React.Dispatch<React.SetStateAction<boolean>>;
  setLocationOptions?: React.Dispatch<React.SetStateAction<any>>;
}

export default function CUWorkStudy(props: Props) {
  const {
    userInfo,
    getListPages,
    fetchListLocation,
    listCity,
    setListCity,
    listSchool,
    setListSchool,
    locationOptions,
    listInfoOverview,
    classify,
    loadingAuto,
    setLoadingAuto,
    setLocationOptions
  } = props;
  const classes = useStyles();
  const meInfo = useSelector((state: any) => state?.meReducer.info);
  const [verify, setVerify] = React.useState<any>(false);
  const [loading, setLoading] = React.useState<any>(false);
  const [loadingConfirm, setLoadingConfirm] = React.useState<any>(false);
  const [typeSelected, setTypeSelected] = React.useState<any>('');
  const [eventSelected, setEventSelected] = React.useState<any>({
    work: {},
    university: {},
    school: {}
  });
  const [anchorEl, setAnchorEl] = React.useState<null | HTMLElement>(null);
  const [openPopper, setOpenPopper] = React.useState(false);
  const [openEdit, setOpenEdit] = React.useState(false);
  const [openCreate, setOpenCreate] = React.useState(false);
  const [openConfirm, setOpenConfirm] = React.useState(false);
  const [errorForm, setErrorForm] = React.useState(false);
  const [isOpenForm, setIsOpenForm] = React.useState<any>({
    work: {
      openForm: false,
      typeForm: 'work'
    },
    university: {
      openForm: false,
      typeForm: 'university'
    },
    school: {
      openForm: false,
      typeForm: 'school'
    }
  });
  const [isLoadingForm, setIsLoadingForm] = React.useState<any>({
    work: false,
    university: false,
    school: false
  });

  const [tempData, setTempData] = React.useState<any>({
    company: null as any,
    position: '',
    city: null as any,
    description: '',
    currently_work: true,
    start_date_work: null as any,
    due_date_work: null as any,
    visibility: 'public',

    university: null as any,
    currently_university: true,
    start_date_university: null as any,
    due_date_university: null as any,
    description_university: '',
    specialized: '',
    specialized1: '',
    specialized2: '',
    attended_for: false,
    degree: '',
    visibility_university: 'public',

    school: null as any,
    description_school: '',
    currently_school: true,
    start_date_school: null as any,
    due_date_school: null as any,
    visibility_school: 'public'
  });

  const history = useHistory();
  const dispatch = useDispatch();

  const handleClickMenu = (event: any) => {
    setAnchorEl(event.currentTarget);
    setOpenPopper(true);
  };

  const handleCloseMenu = () => {
    setAnchorEl(null);
  };

  let listMoreAction = [
    {
      key: 'event_details',
      icon: 'fa-light fa-sparkles',
      label: 'Xem sự kiện trong đời',
      action: () => {
        history.push(
          `/${userInfo.username ? userInfo.username : userInfo.id}/posts/${
            eventSelected[typeSelected].status_id
          }`
        );
      }
    },
    {
      key: 'edit',
      icon: 'fa-light fa-pen',
      label: 'Chỉnh sửa thông tin',

      action: () => {
        handleCloseMenu();
        setOpenEdit(true);
        setIsOpenForm(prev => ({
          ...prev,
          [typeSelected]: {
            openForm: true,
            typeForm: prev[typeSelected].typeForm
          }
        }));
        handleEventSelected(typeSelected);
      }
    },
    {
      key: 'delete_event',
      icon: 'fa-light fa-trash-can',
      label: Object.keys(eventSelected?.work)?.length
        ? 'Xóa nơi làm việc '
        : 'Xóa trường học',
      action: () => {
        setOpenConfirm(true);
      }
    }
  ];

  let day = new Date();
  const handleCreateUpdateLifeEvent = async () => {
    try {
      let response;
      let formData =
        isOpenForm[typeSelected].openForm && typeSelected === 'work'
          ? {
              company: formik.values.company.title
                ? formik.values.company.title
                : formik.values.company,
              page_id: formik.values?.company?.id,
              life_event_category_id: 31,
              position: formik.values.position,
              city: formik.values.city.title
                ? formik.values.city.title
                : formik.values.city,
              description: formik.values.description,
              currently: formik.values.currently_work,
              start_date: formik.values.start_date_work
                ? convertISO8086toLDate(formik.values.start_date_work)
                : null,
              end_date: formik.values.due_date_work
                ? convertISO8086toLDate(formik.values.due_date_work)
                : null,
              visibility: formik.values.visibility
            }
          : isOpenForm[typeSelected].openForm && typeSelected === 'university'
          ? {
              company: formik.values.university.title
                ? formik.values.university.title
                : formik.values.university,
              page_id: formik.values?.university?.id,
              life_event_category_id: 36,
              school_type: 'UNIVERSITY',
              currently: formik.values.currently_university,
              start_date: formik.values.start_date_university
                ? convertISO8086toLDate(formik.values.start_date_university)
                : null,
              end_date: formik.values.due_date_university
                ? convertISO8086toLDate(formik.values.due_date_university)
                : null,
              description: formik.values.description_university,
              concentration1: formik.values.specialized,
              concentration2: formik.values.specialized1,
              concentration3: formik.values.specialized2,
              degree: formik.values.degree,
              attended_for: formik.values.attended_for
                ? 'University'
                : 'Colleges',
              visibility: formik.values.visibility_university
            }
          : {
              company: formik.values.school.title
                ? formik.values.school.title
                : formik.values.school,
              page_id: formik.values?.school?.id,
              life_event_category_id: 36,
              school_type: 'HIGH_SCHOOL',
              description: formik.values.description_school,
              currently: formik.values.currently_school,
              start_date: formik.values.start_date_school
                ? convertISO8086toLDate(formik.values.start_date_school)
                : null,
              end_date: formik.values.due_date_school
                ? convertISO8086toLDate(formik.values.due_date_school)
                : null,
              visibility: formik.values.visibility_school
            };

      if (!eventSelected[typeSelected].id) {
        response = await createUpdatePostApi(
          {
            life_event: formData
          },
          ''
        );
      } else {
        response = await updateLifeEventAccount(
          userInfo?.id,
          eventSelected[typeSelected].id,
          formData
        );
      }

      if (response.status === 200) {
        setIsOpenForm(prev => ({
          ...prev,
          [typeSelected]: {
            openForm: false,
            typeForm: prev[typeSelected].typeForm
          }
        }));
        setIsLoadingForm(prev => ({
          ...prev,
          [typeSelected]: false
        }));
        dispatch(getListLifeEventsRes(userInfo));
        setOpenEdit(false);
        handeleResetEvent(typeSelected);
        setEventSelected(prev => ({ ...prev, [typeSelected]: {} }));
        formik.resetForm();
      }
    } catch (e) {
      setErrorForm(true);
      setIsLoadingForm(prev => ({
        ...prev,
        [typeSelected]: false
      }));
    }
  };

  const handleDeleteLifeEvents = async () => {
    let res = await deleteLifeEventAccount(
      userInfo?.id,
      eventSelected[typeSelected].id
    );
    if (res.status === 200) {
      dispatch(getListLifeEventsRes(userInfo));
      setLoading(false);
      setOpenConfirm(false);
      setLoadingConfirm(false);
      setAnchorEl(null);
    }
  };
  const validationSchema = Yup.object().shape({
    company: Yup.mixed()
      .test(
        'is-valid-company',
        'Chọn công ty hợp lệ, tên công ty không được vượt quá 100 ký tự',
        function (value) {
          if (typeSelected == 'work') {
            if (typeof value === 'string') {
              return value.length <= 100;
            } else if (
              typeof value === 'object' &&
              value !== null &&
              'title' in value
            ) {
              return true;
            }
            return false;
          } else {
            return true;
          }
        }
      )
      .nullable(),
    university: Yup.mixed()
      .test(
        'is-valid-company',
        'Chọn trường học hợp lệ, tên trường học không được vượt quá 100 ký tự',
        function (value) {
          if (typeSelected == 'university') {
            if (typeof value === 'string') {
              return value.length <= 100;
            } else if (
              typeof value === 'object' &&
              value !== null &&
              'title' in value
            ) {
              return true;
            }
            return false;
          } else {
            return true;
          }
        }
      )
      .nullable(),
    school: Yup.mixed()
      .test(
        'is-valid-company',
        'Chọn trường học hợp lệ, tên trường học không được vượt quá 100 ký tự',
        function (value) {
          if (typeSelected == 'school') {
            if (typeof value === 'string') {
              return value.length <= 100;
            } else if (
              typeof value === 'object' &&
              value !== null &&
              'title' in value
            ) {
              return true;
            }
            return false;
          } else {
            return true;
          }
        }
      )
      .nullable(),
    position: Yup.string().max(50, 'Không vượt quá 50 kí tự').nullable(),
    city: Yup.mixed()
      .test(
        'is-valid-company',
        'Vui lòng chọn tên Thành phố/Thị xã, tên không được vượt quá 100 ký tự',
        function (value) {
          if (typeSelected === 'work') {
            if (typeof value === 'string') {
              return value.length <= 100;
            } else if (
              typeof value === 'object' &&
              value !== null &&
              'title' in value
            ) {
              return true;
            }
            return false;
          } else {
            return true;
          }
        }
      )
      .nullable(),
    description: Yup.string().max(250, 'Không vượt quá 250 kí tự').nullable(),
    description_university: Yup.string()
      .max(250, 'Không vượt quá 250 kí tự')
      .nullable(),
    description_school: Yup.string()
      .max(250, 'Không vượt quá 250 kí tự')
      .nullable(),
    specialized: Yup.string().max(50, 'Không vượt quá 50 kí tự').nullable(),
    specialized1: Yup.string().max(50, 'Không vượt quá 50 kí tự').nullable(),
    specialized2: Yup.string().max(50, 'Không vượt quá 50 kí tự').nullable(),
    degree: Yup.string().max(50, 'Không vượt quá 50 kí tự').nullable()
  });
  const formik = useFormik({
    validationSchema: validationSchema,
    initialValues: {
      company: null as any,
      position: '',
      city: null as any,
      description: '',
      currently_work: true,
      start_date_work: null as any,
      due_date_work: null as any,
      visibility: 'public',

      university: null as any,
      currently_university: true,
      start_date_university: null as any,
      due_date_university: null as any,
      description_university: '',
      specialized: '',
      specialized1: '',
      specialized2: '',
      attended_for: false,
      degree: '',
      visibility_university: 'public',

      school: null as any,
      description_school: '',
      currently_school: true,
      start_date_school: null as any,
      due_date_school: null as any,
      visibility_school: 'public'
    },
    onSubmit: () => {
      try {
        if (openEdit) {
          handleCreateUpdateLifeEvent();
        } else {
          handleCreateUpdateLifeEvent();
        }
      } catch (error) {}
    }
  });

  const fieldWork: any = [
    {
      field_type: 'autocomplete_solo',
      name: 'company',
      placeholder: 'Công ty',
      options: listCity,
      fetchData: getListPages,
      multiple: false,
      search: true,
      type_solo: true,
      setList: setListCity,
      loading: loadingAuto,
      setLoading: setLoadingAuto,
      suggest_query: 'Công ty'
    },
    {
      field_type: 'textField',
      name: 'position',
      placeholder: 'Chức vụ...',
      defaultValue: eventSelected?.work?.position
    },
    {
      field_type: 'autocomplete_solo',
      name: 'city',
      placeholder: 'Thành phố/Thị xã',
      options: locationOptions,
      fetchData: fetchListLocation,
      multiple: false,
      search: true,
      type_solo: true,
      setList: setLocationOptions,
      loading: loadingAuto,
      setLoading: setLoadingAuto
    },
    {
      field_type: 'textField',
      name: 'description',
      placeholder: 'Mô tả',
      rows: 4,
      defaultValue: eventSelected?.work?.description
    },
    {
      field_type: 'typography',
      text: 'Khoảng thời gian',
      style: { fontSize: 15, fontWeight: 700 },
      styleDiv: { width: '100%' },
      styleDescription: { fontWeight: 600 }
    },
    {
      field_type: 'checkbox',
      options: [
        {
          name: 'currently_work',
          labelRadio: 'Tôi đang làm việc ở đây'
        }
      ]
    },
    {
      field_type: 'dateTime',
      name: 'start_date_work',
      label: formik.values.currently_work ? 'Từ ' : 'Ngày bắt đầu',
      maxDay: formik.values.due_date_work,
      type: 'date',
      span: 4
    },
    {
      field_type: 'dateTime',
      name: 'due_date_work',
      label: 'Ngày kết thúc',
      type: 'date',
      minDay: formik.values.start_date_work,
      span: 4,
      helper: formik.errors.due_date_work
    }
  ];
  const fieldUniversity = [
    {
      field_type: 'autocomplete_solo',
      name: 'university',
      placeholder: 'Trường học',
      options: listSchool,
      fetchData: getListPages,
      multiple: false,
      search: true,
      type_solo: true,
      setList: setListSchool,
      loading: loadingAuto,
      setLoading: setLoadingAuto,
      suggest_query: 'Trường học'
    },
    {
      field_type: 'typography',
      text: 'Khoảng thời gian',
      style: { fontSize: 15, fontWeight: 700 },
      styleDiv: { width: '100%' },
      styleDescription: { fontWeight: 600 }
    },
    {
      field_type: 'checkbox',
      options: [
        {
          name: 'currently_university',
          labelRadio: 'Đã tốt nghiệp'
        }
      ]
    },
    {
      field_type: 'dateTime',
      name: 'start_date_university',
      label: 'Ngày bắt đầu',
      type: 'date',
      maxDay: formik.values.due_date_university,
      span: 4
    },
    {
      field_type: 'dateTime',
      name: 'due_date_university',
      label: 'Ngày kết thúc',
      type: 'date',
      minDay: formik.values.start_date_university,
      span: 4,
      helper: formik.errors.due_date_university
    },
    {
      field_type: 'textField',
      name: 'description_university',
      placeholder: 'Mô tả',
      rows: 4,
      defaultValue: eventSelected?.university?.description
    },
    {
      field_type: 'textField',
      name: 'specialized',
      descriptionTitle: 'Chuyên ngành',
      placeholder: 'Chuyên ngành',
      styleDescriptionTitle: { fontWeight: '500' },
      defaultValue: eventSelected?.university?.concentration1
    },
    {
      field_type: 'textField',
      name: 'specialized1',
      placeholder: 'Chuyên ngành',
      defaultValue: eventSelected?.university?.concentration2
    },
    {
      field_type: 'textField',
      name: 'specialized2',
      placeholder: 'Chuyên ngành',
      defaultValue: eventSelected?.university?.concentration3
    },
    {
      field_type: 'radio',
      name: 'attended_for',
      label: 'Đã học tại',
      options: [
        {
          value: false,
          labelRadio: 'Cao đẳng'
        },
        {
          value: true,
          labelRadio: 'Lớp Cao học'
        }
      ]
    },
    {
      field_type: 'textField',
      name: 'degree',
      placeholder: 'Bằng cấp',
      defaultValue: eventSelected?.university?.degree
    }
  ];

  const fieldSchool = [
    {
      field_type: 'autocomplete_solo',
      name: 'school',
      placeholder: 'Trường học',
      options: listSchool,
      fetchData: getListPages,
      multiple: false,
      search: true,
      type_solo: true,
      setList: setListSchool,
      loading: loadingAuto,
      setLoading: setLoadingAuto,
      suggest_query: 'Trường học'
    },
    {
      field_type: 'textField',
      name: 'description_school',
      placeholder: 'Mô tả',
      rows: 4,
      defaultValue: eventSelected?.school?.description
    },
    {
      field_type: 'typography',
      text: 'Khoảng thời gian',
      style: { fontSize: 15, fontWeight: 700 },
      styleDiv: { width: '100%' },
      styleDescription: { fontWeight: 600 }
    },
    {
      field_type: 'checkbox',
      options: [
        {
          name: 'currently_school',
          labelRadio: 'Đã tốt nghiệp'
        }
      ]
    },
    {
      field_type: 'dateTime',
      name: 'start_date_school',
      label: 'Ngày bắt đầu',
      type: 'date',
      maxDay: formik.values.due_date_school,
      span: 4
    },
    {
      field_type: 'dateTime',
      name: 'due_date_school',
      label: 'Ngày kết thúc',
      type: 'date',
      minDay: formik.values.start_date_school,
      span: 4,
      helper: formik.errors.due_date_school
    }
  ];

  const handleEventSelected = type => {
    if (eventSelected[type]?.id) {
      if (isOpenForm[type].typeForm === 'work') {
        setTempData(prev => ({
          ...prev,
          company:
            eventSelected[type].page ??
            eventSelected[type].company ??
            eventSelected[type]?.place?.title ??
            '',
          position:
            eventSelected[type].position ?? eventSelected[type].name ?? '',
          city:
            eventSelected[type].city ?? eventSelected[type]?.place?.title ?? '',
          description: eventSelected[type].description
            ? eventSelected[type].description
            : '',
          currently_work: eventSelected[type].currently
            ? eventSelected[type].currently
            : false,
          start_date_work: eventSelected[type].start_date
            ? new Date(eventSelected[type].start_date)
            : null,
          due_date_work: eventSelected[type].end_date
            ? new Date(eventSelected[type].end_date)
            : null,
          visibility: eventSelected[type].visibility ?? 'public'
        }));
      } else if (isOpenForm[type].typeForm === 'university') {
        setTempData(prev => ({
          ...prev,
          university:
            eventSelected[type].page ??
            eventSelected[type].company ??
            eventSelected[type]?.place?.title ??
            '',
          currently_university: eventSelected[type].currently ?? '',
          start_date_university: new Date(eventSelected[type].start_date),
          due_date_university: new Date(eventSelected[type].end_date),
          description_university: eventSelected[type].description ?? '',
          specialized: eventSelected[type].concentration1 ?? '',
          specialized1: eventSelected[type].concentration2 ?? '',
          specialized2: eventSelected[type].concentration3 ?? '',
          degree: eventSelected[type].degree ?? '',
          attended_for:
            eventSelected[type].attended_for === 'university' ? true : false,
          visibility_university: eventSelected[type].visibility ?? 'public'
        }));
      } else {
        setTempData(prev => ({
          ...prev,
          school:
            eventSelected[type].page ??
            eventSelected[type].company ??
            eventSelected[type]?.place?.title ??
            '',
          description_school: eventSelected[type].description ?? '',
          currently_school: eventSelected[type].currently ?? '',
          start_date_school: new Date(eventSelected[type].start_date),
          due_date_school: new Date(eventSelected[type].end_date),
          visibility_school: eventSelected[type].visibility ?? 'public'
        }));
      }
    }
  };

  const handeleResetEvent = type => {
    if (typeSelected === 'work') {
      setTempData(prev => {
        return {
          ...prev,
          company: '',
          position: '',
          city: '',
          description: '',
          currently_work: true,
          start_date_work: null,
          due_date_work: null,
          visibility: 'public'
        };
      });
    } else if (typeSelected === 'university') {
      setTempData(prev => ({
        ...prev,
        university: '',
        currently_university: true,
        start_date_university: null,
        due_date_university: null,
        description_university: '',
        specialized: '',
        specialized1: '',
        specialized2: '',
        degree: '',
        attended_for: false,
        visibility_university: 'public'
      }));
    } else {
      setTempData(prev => ({
        ...prev,
        school: '',
        description_school: '',
        currently_school: '',
        start_date_school: null,
        due_date_school: null,
        visibility_school: 'public'
      }));
    }
  };

  React.useEffect(() => {
    if (tempData && openEdit) {
      formik.setValues(tempData);
    } else if (Object.keys(tempData).length > 0) {
      formik.setValues(tempData);
    }
  }, [JSON.stringify(tempData), openEdit, openCreate]);

  const handleClick = (item: any) => {
    if (item.type === 'work') {
      setIsOpenForm(prev => ({
        ...prev,
        work: {
          openForm: true,
          typeForm: prev[item.type].typeForm
        }
      }));
    } else if (item.type === 'university') {
      setIsOpenForm(prev => ({
        ...prev,
        university: {
          openForm: true,
          typeForm: prev[item.type].typeForm
        }
      }));
    } else {
      setIsOpenForm(prev => ({
        ...prev,
        school: {
          openForm: true,
          typeForm: prev[item.type].typeForm
        }
      }));
    }
  };

  const handleClickEdit = (item: any) => {
    if (item.life_event.school_type === 'UNIVERSITY') {
      setEventSelected(prev => ({
        ...prev,
        university: item.life_event
      }));
    } else if (item.life_event.school_type === 'HIGH_SCHOOL') {
      setEventSelected(prev => ({
        ...prev,
        school: item.life_event
      }));
    } else {
      setEventSelected(prev => ({
        ...prev,
        work: item.life_event
      }));
    }
  };

  const renderAction = type => {
    const isDisabled = () => {
      if (!formik.isValid || !formik.dirty) return true;
      switch (typeSelected) {
        case 'work':
          return !formik.values.company || !formik.values.city;
        case 'university':
          return !formik.values.university;
        case 'school':
          return !formik.values.school;
        default:
          return true;
      }
    };
    return (
      <div className={classes.actionButton}>
        <Visibility
          classNameVisibility={classes.ButtonVisibility}
          styleVisibility={{
            backgroundColor: '#cccccc3b',
            color: '#333',
            padding: '22px 20px'
          }}
          listVisibility={listVisibility}
          visibility={
            isOpenForm[type].typeForm === 'work'
              ? formik.values.visibility ?? 'public'
              : isOpenForm[type].typeForm === 'university'
              ? formik.values.visibility_university ?? 'public'
              : formik.values.visibility_school ?? 'public'
          }
          handleAction={item => {
            if (isOpenForm[type].typeForm === 'work') {
              formik.setFieldValue('visibility', item);
            } else if (isOpenForm[type].typeForm === 'university') {
              formik.setFieldValue('visibility_university', item);
            } else {
              formik.setFieldValue('visibility_school', item);
            }
          }}
        />
        <div className={classes.actionEvent}>
          <ButtonInherit
            label="Hủy"
            style={{ margin: '0px 10px 0px 0px' }}
            action={() => {
              setIsOpenForm(prev => ({
                ...prev,
                [type]: {
                  openForm: false,
                  typeForm: prev[type].typeForm
                }
              }));
              setIsLoadingForm(prev => ({
                ...prev,
                [type]: false
              }));
              handeleResetEvent(type);
              setOpenEdit(false);
              setEventSelected({ work: {}, university: {}, school: {} });
            }}
          ></ButtonInherit>

          <ButtonInherit
            label="Xong"
            // code SN-10297 làm ảnh hưởng, đã báo kiểm tra lại
            // disabled={
            //   !formik.values.university ||
            //   (typeof formik.values.university === 'string' &&
            //     formik.values.university.trim().length === 0)
            // }
            disabled={isDisabled()}
            action={() => {
              try {
                setTypeSelected(type);
                setIsLoadingForm(prev => ({
                  ...prev,
                  [type]: true
                }));
                formik.handleSubmit();
              } catch (e) {
                console.log(e);
              } finally {
                setIsLoadingForm(prev => ({
                  ...prev,
                  [type]: false
                }));
              }
            }}
            loading={isLoadingForm[type] ? true : false}
            color={buttonColor.backgroundColor}
          />
        </div>
      </div>
    );
  };

  const renderSocialField = (options: any, type) => {
    return (
      <Box>
        <SocialFieldUpdate
          setVerify={setVerify}
          verify={verify}
          setLoading={setLoading}
          formik={formik}
          typeField="introduce"
          fieldUpdate={options}
          spacing={0}
        />
        <Divider sx={{ marginTop: '10px' }} />

        {renderAction(type)}
      </Box>
    );
  };

  const renderFormInput = (item: any) => {
    switch (item.type) {
      case 'work':
        return renderSocialField(
          !formik.values.currently_work && formik.values.start_date_work
            ? fieldWork
            : fieldWork?.filter(item => item.name !== 'due_date_work'),
          'work'
        );
      case 'university':
        return renderSocialField(fieldUniversity, 'university');
      case 'school':
        return renderSocialField(fieldSchool, 'school');

      default:
        break;
    }
  };

  //company
  const renderCompanyInfo = company => {
    const displayCompany =
      company?.length > 60
        ? `tại ${company.slice(0, 15)}...`
        : `tại ${company}`;
    return <span style={{ fontWeight: 600 }}>{displayCompany}</span>;
  };

  //position
  const renderPositionText = (hasPosition, categoryCode) => {
    if (categoryCode === 'work') {
      return hasPosition ? <span> tại </span> : <span> Làm việc tại </span>;
    }
    return <span> tại </span>;
  };

  const renderInfoPlace = item => {
    const { company, page, position, life_event_category } =
      item?.life_event || {};

    if (company && !page?.id) {
      return life_event_category?.code === 'work' ? (
        <>
          {!position && <span>Làm việc </span>}
          {renderCompanyInfo(company)}
        </>
      ) : (
        renderCompanyInfo(company)
      );
    }

    return (
      <span>
        {renderPositionText(position, life_event_category?.code)}
        <NameSocial isPopup name={page?.title} object={page} />
      </span>
    );
  };

  const renderCommonAttr = (icon: any, el: any = null, type: any, item) => {
    return type === 'noContent' && userInfo?.id === meInfo?.id ? null : (
      <List>
        <ListItem
          style={{
            display: 'flex',
            alignItems: 'center',
            paddingTop: 0,
            paddingBottom: 0,
            paddingLeft: '10px',
            justifyContent: 'space-between'
          }}
        >
          <div style={{ display: 'flex', width: '100%' }}>
            <ListItemIcon style={{ minWidth: 40 }}>
              <i
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  width: 40,
                  color: '#727B87'
                }}
                className={icon}
              ></i>
            </ListItemIcon>
            <ListItemText
              primary={
                type === 'hasContent' ? (
                  <div>
                    {el?.life_event?.name && !el?.life_event?.company ? (
                      <>
                        <Typography className={classes.lineClamp}>
                          {el.life_event.name}
                        </Typography>
                        <Typography>
                          {el?.life_event?.place ? (
                            <span>
                              <span> tại </span>
                              <NameSocial
                                isPopup
                                name={el.life_event.place.title}
                                object={el.life_event.place}
                              />
                            </span>
                          ) : null}
                        </Typography>
                      </>
                    ) : el?.life_event?.school_type === 'UNIVERSITY' ? (
                      <Typography>
                        Học{' '}
                        {(el.life_event.concentration1 ??
                          el.life_event.concentration2 ??
                          el.life_event.concentration3) ||
                          ''}{' '}
                        {renderInfoPlace(el)}
                      </Typography>
                    ) : el?.life_event?.school_type === 'HIGH_SCHOOL' ? (
                      <Typography className={classes.lineClamp}>
                        Học
                        {el?.life_event?.position
                          ? `${el?.life_event?.position} ở`
                          : null}{' '}
                        {renderInfoPlace(el)}
                      </Typography>
                    ) : (
                      <Typography className={classes.lineClamp}>
                        {el?.life_event?.position
                          ? `${el?.life_event?.position}`
                          : null}{' '}
                        {renderInfoPlace(el)}
                      </Typography>
                    )}
                    {el?.life_event?.school_type === 'UNIVERSITY' ? (
                      <>
                        <Typography
                          style={{ fontSize: 12 }}
                          className={classes.lineClamp}
                        >
                          {el.life_event.degree
                            ? el.life_event.degree + ' . '
                            : null}
                          {(() => {
                            const concentrations = [
                              el.life_event.concentration1,
                              el.life_event.concentration2,
                              el.life_event.concentration3
                            ].filter(Boolean);

                            if (concentrations.length === 2) {
                              return `Cũng từng học ${concentrations[1]}`;
                            } else if (concentrations.length === 3) {
                              return `Cũng từng học ${concentrations[1]} và ${concentrations[2]}`;
                            }
                            return null;
                          })()}
                          {(el?.life_event?.start_date ||
                            el?.life_event?.end_date) &&
                          (el.life_event.concentration1 ||
                            el.life_event.concentration2 ||
                            el.life_event.concentration3)
                            ? ' . '
                            : ''}
                          {el?.life_event?.start_date &&
                          el?.life_event?.end_date &&
                          el?.life_event?.currently
                            ? `Tốt nghiệp vào ${convertISO8086toLDate(
                                el?.life_event?.end_date
                              )}`
                            : el?.life_event?.start_date &&
                              el?.life_event?.end_date
                            ? `Bắt đầu từ ${convertISO8086toLDate(
                                el?.life_event?.start_date
                              )} - ${convertISO8086toLDate(
                                el?.life_event?.end_date
                              )}`
                            : el?.life_event?.start_date &&
                              !el?.life_event?.currently
                            ? `Bắt đầu từ ${convertISO8086toLDate(
                                el?.life_event?.start_date
                              )} - Hiện tại`
                            : el?.life_event?.currently &&
                              el?.life_event?.end_date
                            ? `Tốt nghiệp vào ${convertISO8086toLDate(
                                el?.life_event?.end_date
                              )}`
                            : null}
                        </Typography>
                      </>
                    ) : el?.life_event?.school_type === 'HIGH_SCHOOL' ? (
                      <Typography
                        style={{ fontSize: 12 }}
                        className={classes.lineClamp}
                      >
                        {el?.life_event?.start_date &&
                        el?.life_event?.end_date &&
                        el?.life_event?.currently
                          ? `Tốt nghiệp vào ${convertISO8086toLDate(
                              el?.life_event?.end_date
                            )}`
                          : el?.life_event?.start_date &&
                            el?.life_event?.end_date
                          ? `Bắt đầu từ ${convertISO8086toLDate(
                              el?.life_event?.start_date
                            )} - ${convertISO8086toLDate(
                              el?.life_event?.end_date
                            )}`
                          : el?.life_event?.start_date &&
                            !el?.life_event?.currently
                          ? `Bắt đầu từ ${convertISO8086toLDate(
                              el?.life_event?.start_date
                            )} - Hiện tại`
                          : el?.life_event?.currently &&
                            el?.life_event?.end_date
                          ? `Tốt nghiệp vào ${convertISO8086toLDate(
                              el?.life_event?.end_date
                            )}`
                          : null}
                      </Typography>
                    ) : (
                      <Typography
                        style={{ fontSize: 12 }}
                        className={classes.lineClamp}
                      >
                        {el?.life_event?.start_date &&
                          `Từ ${convertISO8086toLDate(
                            el?.life_event?.start_date
                          )}${
                            el?.life_event?.currently
                              ? ' - Hiện tại .'
                              : el?.life_event?.end_date
                              ? ` - ${convertISO8086toLDate(
                                  el?.life_event?.end_date
                                )} .`
                              : ''
                          }`}{' '}
                        {el?.life_event?.city}
                      </Typography>
                    )}
                    {el?.life_event?.description ? (
                      <Typography
                        style={{ fontSize: 12 }}
                        className={classes.lineClamp}
                      >
                        {el?.life_event?.description}
                      </Typography>
                    ) : null}
                  </div>
                ) : (
                  <div>
                    <Typography>Chưa có thông tin</Typography>
                  </div>
                )
              }
            />
            {userInfo?.id === meInfo?.id ? (
              <div
                className={classes.iconAction}
                onClick={e => {
                  handleClickMenu(e);
                  setTypeSelected(item.type);
                  handleClickEdit(el);
                  setLoadingConfirm(false);
                }}
              >
                <div style={{ marginRight: '10px' }}>
                  {el?.life_event?.visibility === 'private' ? (
                    <i className="fa-solid fa-lock"></i>
                  ) : el?.life_event?.visibility === 'friend' ? (
                    <i className="fa-solid fa-user-group"></i>
                  ) : (
                    <i className="fas fa-globe-asia"></i>
                  )}
                </div>
                <div className={classes.anyAction}>
                  <i className="fa-solid fa-ellipsis"></i>
                </div>
              </div>
            ) : null}
          </div>
        </ListItem>
      </List>
    );
  };

  const renderButton = (item: any) => {
    return (
      <>
        <div
          onClick={() => {
            handleClick(item);
            setOpenCreate(true);
            setTypeSelected(item.type);
            setEventSelected({
              work: {},
              university: {},
              school: {}
            });
          }}
          className={classes.wrapAddAction}
          style={{ padding: '10px  0' }}
        >
          <i
            style={{
              borderRadius: '50%',
              border: `1px solid ${buttonColor.backgroundColor}`,
              width: 30,
              height: 30,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              marginLeft: 5
            }}
            className="fa-solid fa-plus"
          ></i>{' '}
          &nbsp;
          <Typography style={{ fontWeight: 500, marginLeft: 5 }}>
            {item.text ? item.text : 'Thêm thông tin mới'}
          </Typography>
        </div>
      </>
    );
  };

  const renderBody = (
    item: any,
    title: string,
    icon: any,
    data: any,
    index: number
  ) => {
    return (
      <>
        <React.Fragment key={index}>
          <Typography
            style={{ fontWeight: 500, fontSize: 17, marginBottom: '10px' }}
          >
            {title}
          </Typography>
          {isOpenForm[item.type].openForm === true ? (
            <Box sx={{ marginBottom: '15px' }}>{renderFormInput(item)}</Box>
          ) : null}
          {userInfo?.id === meInfo?.id &&
          classify === 'WorkStudy' &&
          !isOpenForm[item.type].openForm
            ? renderButton(item)
            : null}
          {data?.length > 0 ? (
            openEdit && isOpenForm[item.type].openForm ? null : (
              <List sx={{ width: '100%', paddingTop: 0 }}>
                {data.map((el: any, index) => (
                  <React.Fragment key={index}>
                    {el?.life_event
                      ? renderCommonAttr(icon, el, 'hasContent', item)
                      : null}
                  </React.Fragment>
                ))}
              </List>
            )
          ) : (
            <List sx={{ width: '100%', paddingTop: 0 }}>
              {renderCommonAttr(icon, null, 'noContent', item)}
            </List>
          )}
        </React.Fragment>
      </>
    );
  };

  return (
    <React.Fragment>
      <List>
        {listInfoOverview?.map((item: any, index) =>
          renderBody(item, item.title, item.icon, item.data, index)
        )}
      </List>
      {anchorEl && (
        <MenuAction
          anchorEl={anchorEl}
          openPopper={openPopper}
          setOpenPopper={setOpenPopper}
          handleCloseMenu={handleCloseMenu}
          listMenu={listMoreAction}
        />
      )}
      {openConfirm && (
        <DialogConfirmDelete
          open={openConfirm}
          handleClose={() => {
            setOpenConfirm(false);
            setLoadingConfirm(false);
          }}
          alignText="center"
          title="Bạn chắc chứ?"
          text="Bạn có chắc chắn muốn gỡ công việc này khỏi trang cá nhân của mình không? Nếu xóa thì bạn không thể hoàn tác nữa."
          action={handleDeleteLifeEvents}
          loading={loadingConfirm}
          setLoading={setLoadingConfirm}
        />
      )}
      {errorForm && (
        <DialogConfirm
          open={errorForm}
          handleClose={() => {
            setErrorForm(false);
          }}
          alignText="center"
          title="Thông tin không hợp lệ"
          text="Vui lòng nhập thông tin hợp lệ và không để trống.Hãy thử lại!!"
        />
      )}
    </React.Fragment>
  );
}
