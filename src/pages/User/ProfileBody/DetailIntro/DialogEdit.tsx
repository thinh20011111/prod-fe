import {
  Autocomplete,
  Grid,
  Link,
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
  TextField,
  Theme,
  Typography
} from '@mui/material';
import { makeStyles } from '@mui/styles';
import * as React from 'react';
import { useSelector } from 'react-redux';
import { postUpdateInfoUser } from 'src/apis/socialUser';
import ButtonInherit from 'src/components/Button/ButtonInherit';
import ButtonOption from 'src/components/Button/ButtonOption';
import avatarDefault from 'src/assets/images/group_cover.png';
import TextInput from 'src/components/Input/SocialInput/InputText';
import MenuAction from 'src/components/Menu';
import Visibility from 'src/components/Visibility';
import {
  listVisibility,
  optionDate,
  optionMonth,
  optionYear
} from 'src/constants/common';
import { genderOptions } from 'src/constants/groupFilterType';

import {
  addFamilyRelationship,
  deleteFamilyRelationship,
  deleteRelationship,
  getAboutUser,
  postUpdateRelationshipUser,
  updateFamilyUser
} from 'src/apis/socialUser';
import IconButtonOptions from 'src/components/Button/IconButtonOption';
import DialogConfirm from 'src/components/Dialog/DialogConfirmDelete';
import AutocompleteUser from 'src/components/Dialog/DialogEditProfile/AutocomplateUser';
import AvatarSocial from 'src/components/ProfileCardImage/AvatarSocial';
import SnackbarNotification from 'src/components/Snackbar/SnackbarSocial';
import _, { values } from 'lodash';
import { buttonColor } from 'src/constants/styles';

const useStyles = makeStyles((theme: Theme) => ({
  title: {
    fontWeight: '500 !important',
    fontSize: '17px !important'
  },
  wrapContent: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    margin: '12px',
    '& i': {
      fontSize: '20px !important'
    }
  },
  wrapText: {
    fontSize: '15px !important',
    color: theme.palette.mode === 'dark' ? '#b8b8b8' : '#65676b',
    fontWeight: '500 !important'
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
    color: '#65676b'
  },
  listButtons: {
    display: 'flex',
    flexDirection: 'column'
  },
  imgSocial: {
    width: '24px',
    marginLeft: '-2px'
  },
  listSocial: {
    display: 'flex',
    alignItems: 'center'
  },
  listItem: {
    width: '100%',
    display: 'flex',
    alignItems: 'center',
    paddingTop: 0,
    paddingBottom: 0,
    marginTop: 10,
    justifyContent: 'space-between'
  },
  lineClamp: {
    display: '-webkit-box',
    WebkitLineClamp: '2',
    WebkitBoxOrient: 'vertical',
    overflow: 'hidden',
    wordBreak: 'break-all'
  },
  itemFlex: {
    display: 'flex',
    alignItems: 'center'
  },
  listAvatar: {
    width: '40px',
    height: '40px',
    objectFit: 'cover',
    borderRadius: '10px',
    marginRight: '10px'
  },
  divYear: {
    [theme.breakpoints.up('xs')]: {
      display: 'grid !important',
      gridTemplateColumns: '1fr',
      gridGap: '10px'
    },
    [theme.breakpoints.up('md')]: {
      display: 'flex !important'
    }
  },
  divMonth: {
    [theme.breakpoints.up('xs')]: {
      display: 'grid !important',
      gridTemplateColumns: '1fr',
      gridGap: '10px'
    },
    [theme.breakpoints.up('md')]: {
      display: 'flex !important'
    }
  },
  boxNoti: {
    display: 'flex',
    alignItems: 'center',
    marginTop: '10px',
    marginLeft: '14px'
  }
}));

interface Props {
  lifeEvents?: any;
  aboutUser?: any;
  setAboutUser?: React.Dispatch<React.SetStateAction<any>> | any;
  listInfo?: any;
  text?: String;
  buttonSocial?: any;
  friend?: any;
  relationshipCategories?: any;
  familyCategories?: any;
  locationOptions?: any;
}

export default function FolderList(props: Props) {
  const classes = useStyles();
  const {
    lifeEvents,
    aboutUser,
    setAboutUser,
    listInfo,
    text,
    buttonSocial,
    friend,
    relationshipCategories,
    familyCategories,
    locationOptions
  } = props;
  const [openEdit, setOpenEdit] = React.useState(false);
  const [relationshipSelected, setRelationshipSelected] =
    React.useState<any>(null);
  const meInfo = useSelector((state: any) => state?.meReducer.info);
  const userInfo = useSelector((state: any) => state.userReducer.infor) || {};
  const [anchorEl, setAnchorEl] = React.useState<null | HTMLElement>(null);
  const [openPopper, setOpenPopper] = React.useState(false);
  const [userSelected, setUserSelected] = React.useState<any>();
  const [dataUpdate, setDataUpdate] = React.useState<any>({});
  const [visibility, setVisibility] = React.useState<any>([
    { field: 'account_web_link', visibility: 'public' },
    { field: 'account_social', visibility: 'public' },
    { field: 'birth_year', visibility: 'public' },
    { field: 'birth_date', visibility: 'public' },
    { field: 'birth_month', visibility: 'public' },
    { field: 'other_name', visibility: 'public' },
    { field: 'date', visibility: 'public' },
    { field: 'address', visibility: 'public' },
    { field: 'description', visibility: 'public' },
    { field: 'web_site', visibility: 'public' },
    { field: 'phone_number', visibility: 'public' },
    { field: 'hometown_id', visibility: 'public' },
    { field: 'gender', visibility: 'public' },
    { field: 'place_live_id', visibility: 'public' }
  ]);

  const [activity, setActivity] = React.useState<any>('add');
  const [selectedFamily, setSelectedFamily] = React.useState<any>();
  const [idRelationship, setIdRelationship] = React.useState<any>();
  const [nameSocial, setNameSocial] = React.useState<any>([]);
  const [valueWeb, setValueWeb] = React.useState<any>([]);
  const [valueSocial, setValueSocial] = React.useState<any>([]);
  const [listInputWeb, setListInputWeb] = React.useState<any>(0);
  const [listInputSocial, setListInputSocial] = React.useState<any>(0);
  const [updateField, setUpdateField] = React.useState<any>(false);
  const [openConfirm, setOpenConfirm] = React.useState<any>(false);
  const [textError, setTextError] = React.useState<any>('');
  const [isUpdate, setIsUpdate] = React.useState<any>({
    place_live: false,
    hometown: false,
    address: false,
    isOtherName: false,
    isPhoneNumber: false,
    isRelationship: false,
    isGender: false,
    isDescription: false,
    isDate: false,
    isFamily: false,
    isAccountWebLink: false
  });

  const [webError, setWebError] = React.useState(false);
  const [socialError, setSocialError] = React.useState(false);
  const [isLoading, setIsLoading] = React.useState({
    place_live: false,
    hometown: false,
    address: false,
    isOtherName: false,
    isPhoneNumber: false,
    isRelationship: false,
    isGender: false,
    isDescription: false,
    isDate: false,
    isFamily: false,
    isAccountWebLink: false
  });
  const [dataRelationship, setDataRelationship] = React.useState<any>({
    relationship_category: null,
    visibility: 'public',
    partner: null,
    start_date: null,
    year: new Date().getFullYear(),
    month: new Date().getMonth(),
    date: new Date().getDate()
  });
  const [dataFamily, setDataFamily] = React.useState<any>({
    family_relationship_category_id: null,
    visibility: 'public',
    partner_id: null,
    start_date: null
  });
  const [noti, setNoti] = React.useState<any>({
    code: 200,
    message: ''
  });
  const [openSnackbar, setOpenSnackbar] = React.useState(false);
  const uniqueFamily = aboutUser?.family_members?.filter(
    (item, index, self) =>
      self.findIndex(value => value.partner.id === item.partner.id) === index
  );

  const handleInputChange = (value, item, reason) => {
    const trimValue = value.trimStart();
    debounceFilterOptions(trimValue, item, reason);
  };

  const debounceFilterOptions = React.useCallback(
    _.debounce((inputValue, item, reason) => {
      if (reason === 'input') {
        setDataUpdate(prev => ({
          ...prev,
          [item?.isRenderButton]: inputValue
        }));
      }
    }, 500),
    []
  );

  const convertCurrentTime = (text: string) => {
    const currentTime = text.split('-');
    const [year, month, day] = currentTime;
    return `ngày ${day} tháng ${month} năm ${year}`;
  };

  const handleChange = (value, index, type) => {
    if (type === 'account_web_link') {
      const newValueWeb = valueWeb.map((el, i) =>
        i === index ? { url: value, isError: value?.length > 200 } : el
      );
      setValueWeb(newValueWeb);
      setWebError(newValueWeb.some(web => web.isError));
    } else {
      const newValueSocial = valueSocial.map((el, i) =>
        i === index ? { text: value, isError: value?.length > 150 } : el
      );
      setValueSocial(newValueSocial);
      setSocialError(newValueSocial.some(social => social.isError));
    }
  };

  const handleClickMenu = (event: any, partner: any, type = null) => {
    setAnchorEl(event.currentTarget);
    setOpenPopper(true);
  };
  async function fetchAboutUser(id) {
    let response = await getAboutUser(id, null);
    if (response.status === 200) {
      setAboutUser(response.data);
    }
  }

  const handleCloseMenu = () => {
    setAnchorEl(null);
  };
  const deleteInfoUser = async (params: any) => {
    if (params === 'relationship') {
      let res = await deleteRelationship(idRelationship);
      if (res.status === 200) {
        setAboutUser(prev => ({
          ...prev,
          account_relationship: res.data
        }));
      }
    } else if (params === 'family') {
      let res = await deleteFamilyRelationship(selectedFamily);
      if (res.status === 200) {
        setOpenSnackbar(true);
        setNoti({
          code: 200,
          message: 'Xóa thành viên gia đình thành công.'
        });
        fetchAboutUser(meInfo?.id);
      }
    } else {
      let response = await postUpdateInfoUser({
        [params]: null,
        account_display_fields: [
          {
            field: params,
            visibility: 'public'
          }
        ]
      });
      if (response.status === 200) {
        setAboutUser(prev => ({
          ...prev,
          general_information: response.data
        }));
      }
    }
  };
  const filterWorkAndEducation = () => {
    let arrayWork: any = [];
    let arrayEducation: any = [];
    lifeEvents?.map((el: any) =>
      el?.life_event?.life_event_category?.id > 31 &&
      el?.life_event?.life_event_category?.id < 36
        ? arrayWork.push({
            icon: 'fas fa-briefcase fa-xl',
            text:
              `${el?.life_event?.name}` +
              ' tại ' +
              `${el?.life_event?.place?.name}`
          })
        : el?.life_event?.school_type !== null
        ? arrayEducation.push({
            icon: 'fas fa-graduation-cap fa-xl',
            text:
              `${el?.life_event?.name}` +
              ' tại ' +
              `${el?.life_event?.place?.name}`
          })
        : null
    );
  };

  React.useEffect(() => {
    filterWorkAndEducation();
  }, [lifeEvents]);

  React.useEffect(() => {
    if (
      aboutUser?.general_information &&
      Object.keys(aboutUser?.general_information).length
    ) {
      const visibilityUser =
        aboutUser?.general_information?.account_display_fields ?? [];
      const newVisibility = [...visibility];
      visibilityUser.forEach(item => {
        const index = visibility.findIndex(el => el.field === item.field);
        if (index !== -1) {
          newVisibility[index] = item;
        }
      });
      setVisibility(newVisibility);
      setDataUpdate({
        place_live: {
          ...aboutUser?.general_information?.place_live,
          title: aboutUser?.general_information?.place_live?.title ?? ''
        },
        hometown: {
          ...aboutUser?.general_information?.hometown,
          title: aboutUser?.general_information?.hometown?.title ?? ''
        },
        address: aboutUser?.general_information?.address ?? '',
        gender: aboutUser?.general_information?.gender,
        birth_date: aboutUser?.general_information?.birth_date,
        birth_month: aboutUser?.general_information?.birth_month,
        birth_year: aboutUser?.general_information?.birth_year,
        other_name: aboutUser?.general_information?.other_name,
        phone_number: aboutUser?.general_information?.phone_number,
        description: aboutUser?.general_information?.description,
        account_web_link: aboutUser?.general_information?.account_web_link,
        account_social: aboutUser?.general_information?.account_social
      });
      setDataRelationship({
        relationship_category:
          aboutUser?.account_relationship?.relationship_category,
        visibility: aboutUser?.account_relationship?.visibility ?? 'public',
        partner: aboutUser?.account_relationship?.partner,
        start_date: aboutUser?.account_relationship?.start_date,
        year: new Date(
          aboutUser?.account_relationship?.start_date
        ).getFullYear(),
        month:
          new Date(aboutUser?.account_relationship?.start_date).getMonth() + 1,
        date: new Date(aboutUser?.account_relationship?.start_date).getDate()
      });
      setIdRelationship(aboutUser?.account_relationship?.id);
    }
  }, [JSON.stringify(aboutUser)]);
  const renderButton = (text: any, index: any, el) => {
    return (
      <>
        <div
          onClick={() => {
            setDataFamily({
              family_relationship_category_id: null,
              visibility: 'public',
              partner_id: null,
              start_date: null
            });
            setUpdateField(false);
            setSelectedFamily('');
            handleClick(index);
            setUserSelected(el);
          }}
          className={classes.wrapAddAction}
        >
          <i
            style={{
              borderRadius: '50%',
              border: `1px solid ${buttonColor.backgroundColor}`,
              width: 24,
              height: 24,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              marginLeft: 5
            }}
            className="fa-solid fa-plus"
          ></i>{' '}
          &nbsp;
          <Typography style={{ fontWeight: 500, marginLeft: 5 }}>
            Thêm thông tin về {text}
          </Typography>
        </div>
      </>
    );
  };

  let listMoreAction = [
    {
      key: 'edit',
      icon: 'fa-light fa-pen',
      label: 'Chỉnh sửa thông tin',
      action: () => {
        setUpdateField(true);
        handleCloseMenu();
        setOpenEdit(true);
        setRelationshipSelected(aboutUser?.account_relationship);
        setIsUpdate(prev => ({
          ...prev,
          [userSelected?.isRenderButton]: true
        }));
      }
    },
    {
      key: 'delete',
      icon: 'fa-light fa-trash-can',
      label: 'Xóa thành viên gia đình',
      action: () => {
        deleteInfoUser('family');
        handleCloseMenu();
      }
    }
  ];
  const handleUpdateFamily = async (params: any) => {
    try {
      let response = await addFamilyRelationship(params);
      if (response.status === 200) {
        setIsLoading(prev => ({
          ...prev,
          isFamily: false
        }));
        setIsUpdate(prev => ({
          ...prev,
          isFamily: false
        }));
        fetchAboutUser(meInfo?.id);
      }
    } catch (error: any) {
      setOpenConfirm(true);
      setTextError(
        error.response.status === 422
          ? 'Có các lỗi sau: chưa có người thân được chọn hoặc mối quan hệ đã tồn tại!'
          : 'Xảy ra lỗi trong quá trình gửi.Vui lòng thử lại sau!'
      );
    }
  };
  const handlePatchFamily = async (params: any, id: any) => {
    try {
      let response = await updateFamilyUser(params, id);
      if (response.status === 200) {
        setIsLoading(prev => ({
          ...prev,
          isFamily: false
        }));
        setIsUpdate(prev => ({
          ...prev,
          isFamily: false
        }));
        fetchAboutUser(meInfo?.id);
      }
    } catch (err: any) {
      setOpenConfirm(true);
      setTextError(
        err.status === 422
          ? 'Vui lòng chọn người thân của bạn!'
          : 'Xảy ra lỗi trong quá trình gửi.Vui lòng thử lại sau!'
      );
    }
  };

  const handleUpdateRelationship = async (params: any, renderButton) => {
    let response = await postUpdateRelationshipUser(
      params,
      relationshipSelected ? 'update' : 'create',
      relationshipSelected
    );
    if (response.status === 200) {
      if (!params.relationship_category_id) {
        setAboutUser(prev => ({
          ...prev,
          account_relationship: null
        }));
      } else {
        setAboutUser(prev => ({
          ...prev,
          account_relationship: response.data
        }));
      }
      setOpenEdit(false);
      setRelationshipSelected(null);
      setIsUpdate(prev => ({
        ...prev,
        [renderButton]: false
      }));
      setIsLoading(prev => ({
        ...prev,
        [renderButton]: false
      }));
    }
  };

  const handleEditRelationship = async (index: any, renderButton) => {
    let start_date = null;

    if (
      dataRelationship.year &&
      dataRelationship.month &&
      dataRelationship.date
    ) {
      start_date = new Date(
        dataRelationship.year,
        dataRelationship.month - 1,
        dataRelationship.date
      );
    }

    let params = {
      relationship_category_id: dataRelationship.relationship_category?.id,
      visibility: dataRelationship.visibility,
      partner_id:
        dataRelationship.relationship_category?.id === 2
          ? null
          : dataRelationship.partner?.id,
      start_date: start_date
    };

    if (!start_date) {
      params.start_date = null;
    }
    handleUpdateRelationship(params, renderButton);
  };

  const handleUpdateUser = async (index: any, renderButton) => {
    let formDataUpdate;
    let formDataCreate;
    let itemSocial;
    let itemWeb;
    if (valueWeb?.length) {
      itemWeb = valueWeb?.filter(iw => iw?.url)?.concat(dataUpdate[index]);
    }
    if (valueSocial?.length) {
      itemSocial = valueSocial
        ?.filter(it => it?.text)
        ?.map((item, index) => {
          return {
            ...item,
            social_category_id: nameSocial[index]?.social_category_id
          };
        });
    }

    if (index === 'date') {
      formDataUpdate = {
        birth_year: dataUpdate?.['birth_year'],
        birth_month: dataUpdate?.['birth_month'],
        birth_date: dataUpdate?.['birth_date'],
        account_display_fields: visibility
      };
    } else if (index === 'account_web_link') {
      if (!updateField) {
        formDataCreate = {
          account_web_link: itemWeb,
          account_display_fields: visibility
        };
      } else {
        formDataCreate = {
          account_web_link: dataUpdate[index]?.filter(iw => iw?.url),
          account_display_fields: visibility
        };
      }
    } else if (index === 'account_social') {
      if (!updateField) {
        formDataCreate = {
          account_social: itemSocial?.concat(dataUpdate[index]),
          account_display_fields: visibility
        };
      } else {
        formDataCreate = {
          account_social: dataUpdate[index]?.filter(is => is?.text),
          account_display_fields: visibility
        };
      }
    } else {
      formDataUpdate = {
        [index]:
          index === 'place_live_id'
            ? dataUpdate?.place_live?.id
              ? dataUpdate?.place_live?.id
              : dataUpdate?.place_live
            : index === 'hometown_id'
            ? dataUpdate?.hometown?.id
              ? dataUpdate?.hometown?.id
              : dataUpdate?.hometown
            : index === 'address'
            ? dataUpdate?.address?.title
              ? dataUpdate?.address?.title
              : dataUpdate?.address
            : dataUpdate[index],
        account_display_fields: visibility
      };
    }
    let response;
    try {
      response = await postUpdateInfoUser(
        index === 'account_web_link' || index === 'account_social'
          ? formDataCreate
          : formDataUpdate
      );
      if (response.status === 200) {
        setAboutUser(prev => ({
          ...prev,
          general_information: response.data
        }));
        setOpenEdit(false);
        setIsUpdate(prev => ({
          ...prev,
          [renderButton]: false
        }));
        setIsLoading(prev => ({
          ...prev,
          [renderButton]: false
        }));
      }
      if (renderButton === 'isAccountWebLink') {
        setListInputWeb(0);
        setValueWeb([]);
      } else if (renderButton === 'isAccountSocial') {
        setListInputSocial(0);
        setValueSocial([]);
        setNameSocial([]);
      }
    } catch (err: any) {
      if (
        [
          'isAccountWebLink',
          'isPhoneNumber',
          'place_live',
          'hometown',
          'isOtherName',
          'address',
          'isDate',
          'isDescription'
        ].includes(renderButton)
      ) {
        setOpenConfirm(true);
        setTextError(() => renderError(renderButton, err));
        setIsLoading(prev => ({
          ...prev,
          [renderButton]: false
        }));
      }
    }
  };

  const renderError = (type, err) => {
    if (err.response?.status === 422) {
      if (type === 'isOtherName') {
        return 'Tên biệt danh không vượt quá 20 ký tự.Vui lòng điền lại thông tin!';
      } else if (type === 'isDate') {
        return 'Tuổi của bạn không đủ 14 tuổi.Vui lòng điền lại thông tin!';
      } else if (type === 'isDescription') {
        return 'Tiểu sử chỉ được phép nhập tối đa 100 ký tự!';
      } else {
        return (
          err?.response?.data?.error ??
          'Có lỗi xảy ra trong quá trình gửi.Vui lòng thử lại sau!'
        );
      }
    } else {
      return 'Có lỗi xảy ra trong quá trình gửi.Vui lòng thử lại sau!';
    }
  };

  const handleClick = (type: any) => {
    setActivity('add');
    if (type === 'place_live_id') {
      setOpenEdit(true);
      setIsUpdate(prev => ({
        ...prev,
        place_live: true
      }));
    } else if (type === 'hometown_id') {
      setOpenEdit(true);
      setIsUpdate(prev => ({
        ...prev,
        hometown: true
      }));
    } else if (type === 'other_name') {
      setOpenEdit(true);
      setIsUpdate(prev => ({
        ...prev,
        isOtherName: true
      }));
    } else if (type === 'phone_number') {
      setOpenEdit(true);
      setIsUpdate(prev => ({
        ...prev,
        isPhoneNumber: true
      }));
    } else if (type === 'address') {
      setOpenEdit(true);
      setIsUpdate(prev => ({
        ...prev,
        address: true
      }));
    } else if (type === 'gender') {
      setOpenEdit(true);
      setIsUpdate(prev => ({
        ...prev,
        isGender: true
      }));
    } else if (type === 'description') {
      setOpenEdit(true);
      setIsUpdate(prev => ({
        ...prev,
        isDescription: true
      }));
    } else if (type === 'date') {
      setOpenEdit(true);
      setIsUpdate(prev => ({
        ...prev,
        isDate: true
      }));
    } else if (type === 'family') {
      setOpenEdit(true);
      setIsUpdate(prev => ({
        ...prev,
        isFamily: true
      }));
    } else if (type === 'relationship') {
      setOpenEdit(true);
      setIsUpdate(prev => ({
        ...prev,
        isRelationship: true
      }));
    } else if (type === 'account_web_link') {
      setIsUpdate(prev => ({
        ...prev,
        isAccountWebLink: true
      }));
      setValueWeb(prev => [...prev, '']);
      setListInputWeb(prev => prev + 1);
    } else if (type === 'account_social') {
      setIsUpdate(prev => ({
        ...prev,
        isAccountSocial: true
      }));
      setValueSocial(prev => [...prev, '']);
      setListInputSocial(prev => prev + 1);
      setNameSocial(prev => [
        ...prev,
        { name: 'Instagram', social_category_id: 1 }
      ]);
    }
  };

  const handleVisibility = (index, item) => {
    const newVisibility = visibility.map(el => {
      if (el?.field === index) {
        return { field: index, visibility: item };
      } else {
        return el;
      }
    });
    setVisibility(newVisibility);
  };

  const cutStringToArray = (inputString: string, chunkSize: number) => {
    const stringLength = inputString.length;
    const numberOfChunks = Math.ceil(stringLength / chunkSize); // chia chuỗi thành các đoạn
    let resultArray: string[] = new Array(numberOfChunks);
    for (let i = 0; i < numberOfChunks; i++) {
      const start: number = i * chunkSize;
      const end: number = Math.min(start + chunkSize, stringLength);
      resultArray[i] = inputString.slice(start, end);
    }
    return resultArray;
  };
  const renderCommonItem = (el: any, type: any) => {
    return (
      <div>
        <ListItem>
          <Grid className={classes.listItem}>
            <Grid md={11} sx={{ display: 'flex', width: '100%' }}>
              {el?.index !== 'account_social' ? (
                <ListItemIcon style={{ minWidth: 34 }}>
                  <i
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      color: '#727B87'
                    }}
                    className={el.icon}
                  ></i>
                </ListItemIcon>
              ) : null}
              {el?.index === 'account_web_link' ? (
                type === 'hasContent' ? (
                  <ListItemText
                    primary={el?.text?.map((item: any, index) => (
                      <Link
                        key={index}
                        target="_blank"
                        href={item.url}
                        display="block"
                      >
                        {cutStringToArray(item.url, 70).map(itemLink => {
                          return (
                            <Typography color={buttonColor.backgroundColor}>
                              {itemLink}
                            </Typography>
                          );
                        })}
                      </Link>
                    ))}
                  />
                ) : (
                  <ListItemText
                    primary={<Typography>Chưa có thông tin</Typography>}
                  />
                )
              ) : el?.index === 'account_social' ? (
                type === 'hasContent' ? (
                  <div>
                    {el?.text.map((item: any, index) => (
                      <div
                        style={{
                          display: 'flex',
                          alignItems: 'center',
                          margin: '4px 0'
                        }}
                        key={item.icon}
                      >
                        <img
                          style={{
                            marginRight: '10px'
                          }}
                          width={24}
                          height={24}
                          alt=""
                          src={
                            el?.icon?.find(
                              el2 => el2.id === item.social_category_id
                            )?.icon
                          }
                        />
                        <Typography className={classes.lineClamp}>
                          {item?.text}
                        </Typography>
                      </div>
                    ))}
                  </div>
                ) : (
                  <>
                    <ListItemIcon style={{ minWidth: 34 }}>
                      <i
                        style={{
                          display: 'flex',
                          alignItems: 'center',
                          color: '#727B87'
                        }}
                        className={el.icon}
                      ></i>
                    </ListItemIcon>
                    <ListItemText
                      primary={<Typography>Chưa có thông tin</Typography>}
                    />
                  </>
                )
              ) : (
                <ListItemText
                  primary={
                    <Typography>
                      {el.text.length > 50
                        ? `${el.text.substring(0, 50)}...`
                        : el.text}
                    </Typography>
                  }
                  secondary={<Typography>{el.key}</Typography>}
                />
              )}
            </Grid>
            {aboutUser?.id === meInfo?.id &&
            el?.text !== 'Chưa có thông tin' ? (
              <Grid
                sx={{ alignItems: 'center' }}
                className={classes.iconButton}
                onClick={e => {
                  handleClickMenu(e, el);
                  setUserSelected(el);
                  setActivity('edit');
                  if (el?.index === 'account_social') {
                    setNameSocial(dataUpdate[el?.index]);
                  }
                }}
              >
                <i
                  className="fa-solid fa-ellipsis"
                  style={{ textAlign: 'right', display: 'block' }}
                ></i>
              </Grid>
            ) : null}
          </Grid>
        </ListItem>
      </div>
    );
  };

  const renderInfor = (el: any) => {
    if (el.text !== 'Chưa có thông tin') {
      if (
        el.type === 'relative' &&
        aboutUser?.account_relationship?.relationship_category?.name !==
          'Single'
      ) {
        return (
          <>
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                marginRight: 16
              }}
            >
              <div className={classes.wrapContent}>
                <div className={classes.wrapContentIcon}>
                  {((aboutUser?.account_relationship?.status === 'pending' ||
                    aboutUser?.account_relationship?.status === 'rejected') &&
                    meInfo?.id !== userInfo?.id) ||
                  (aboutUser?.account_relationship?.status === 'rejected' &&
                    meInfo?.id === userInfo?.id) ? (
                    <i className="fa-solid fa-heart"></i>
                  ) : (
                    <AvatarSocial
                      type="feed"
                      avatarObj={
                        aboutUser?.account_relationship?.partner
                          ?.avatar_media ??
                        aboutUser?.account_relationship?.partner?.url
                          ?.preview_url
                      }
                      style={{ width: 40, height: 40, marginRight: '6px' }}
                    />
                  )}
                  &nbsp;
                  {((aboutUser?.account_relationship?.status === 'pending' ||
                    aboutUser?.account_relationship?.status === 'rejected') &&
                    meInfo?.id !== userInfo?.id) ||
                  (aboutUser?.account_relationship?.status === 'rejected' &&
                    meInfo?.id === userInfo?.id) ? (
                    <div style={{ marginLeft: '10px' }}>
                      <Typography>
                        {el.type === 'relative'
                          ? aboutUser?.account_relationship
                              ?.relationship_category?.name
                          : aboutUser?.account_relationship
                              ?.family_relationship_category?.name}
                      </Typography>
                      <Typography className={classes.wrapSubText}>
                        {aboutUser?.account_relationship?.start_date
                          ? ` đã bắt đầu từ ${aboutUser?.account_relationship?.start_date}`
                          : ''}
                      </Typography>
                    </div>
                  ) : (
                    <div>
                      <Typography className={classes.wrapText}>
                        {aboutUser?.account_relationship?.partner?.display_name
                          ? aboutUser?.account_relationship?.partner
                              ?.display_name
                          : aboutUser?.account_relationship?.partner
                              ?.username ??
                            aboutUser?.account_relationship?.partner?.label}
                      </Typography>
                      <Typography className={classes.wrapSubText}>
                        {el.type === 'relative'
                          ? aboutUser?.account_relationship
                              ?.relationship_category?.name
                          : aboutUser?.account_relationship
                              ?.family_relationship_category?.name}
                        {''}
                        {aboutUser?.account_relationship?.status === 'pending'
                          ? ' (Đang chờ)'
                          : ''}
                        {aboutUser?.account_relationship?.start_date
                          ? ` đã bắt đầu từ ${convertCurrentTime(
                              aboutUser?.account_relationship?.start_date
                            )}`
                          : ''}
                      </Typography>
                    </div>
                  )}
                </div>
              </div>
              {aboutUser?.id === meInfo?.id ? (
                <div
                  style={{ alignItems: 'center' }}
                  className={classes.iconButton}
                  onClick={e => {
                    handleClickMenu(e, el);
                    setUserSelected(el);
                    setActivity('edit');
                  }}
                >
                  <i className="fa-solid fa-ellipsis"></i>
                </div>
              ) : null}
            </div>
          </>
        );
      } else if (el.type === 'family') {
        return (
          <>
            {uniqueFamily?.map((i: any, index) => {
              return (aboutUser?.id === meInfo?.id &&
                i.status !== 'rejected') ||
                i.status === 'approved'
                ? renderFamilyCommon(i, el)
                : null;
            })}
            {uniqueFamily?.filter(item => item.status === 'approved')
              ?.length === 0 &&
              aboutUser?.id !== meInfo?.id && (
                <div className={classes.boxNoti}>
                  <i
                    className="fa-solid fa-people-roof"
                    style={{ marginRight: '10px' }}
                  ></i>
                  <Typography sx={{ fontWeight: '500px', color: '#65676b' }}>
                    Không có thành viên gia đình nào để hiển thị
                  </Typography>
                </div>
              )}
            {aboutUser?.id === meInfo?.id && renderButton(el.key, el.index, el)}
          </>
        );
      } else return renderCommonItem(el, 'hasContent');
    } else {
      if (
        aboutUser?.id === meInfo?.id &&
        !(el?.index === 'account_web_link' || el?.index === 'account_social')
      ) {
        return renderButton(el.key, el.index, el);
      } else return renderCommonItem(el, 'noContent');
    }
  };
  const renderFamilyCommon = (i: any, el: any) => {
    return (
      <>
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            marginRight: 16
          }}
        >
          <div className={classes.wrapContent}>
            <div className={classes.wrapContentIcon}>
              <AvatarSocial
                type="feed"
                avatarObj={i?.partner?.avatar_media}
                style={{ width: 40, height: 40, marginRight: '6px' }}
              />{' '}
              &nbsp;
              <div>
                <Typography className={classes.wrapText}>
                  Bạn là {i?.family_relationship_category?.name} của {''}
                  {i?.partner?.display_name
                    ? i?.partner?.display_name
                    : i?.partner?.username}
                  {i?.status === 'pending' ? '(Đang chờ)' : ''}
                </Typography>
                <Typography className={classes.wrapSubText}>
                  {i?.start_date ? `Đã bắt đầu từ ${i?.start_date}` : ''}
                </Typography>
              </div>
            </div>
          </div>
          {aboutUser?.id === meInfo?.id ? (
            <div
              style={{ alignItems: 'center' }}
              className={classes.iconButton}
              onClick={e => {
                handleClickMenu(e, el);
                setUserSelected(el);
                setActivity('edit');
                setSelectedFamily(i.id);
                setDataFamily({
                  family_relationship_category_id:
                    i.family_relationship_category.id,
                  visibility: i.visibility,
                  partner_id: i.partner.id,
                  start_date: i.start_date
                });
              }}
            >
              <i className="fa-solid fa-ellipsis"></i>
            </div>
          ) : null}
        </div>
      </>
    );
  };
  const isShowAutocompleteUser = relationshipCategories.some(
    category => category.id === 2 || category.id === 8
  );
  const renderAutoComplete = () => {
    return (
      <>
        {isShowAutocompleteUser && (
          <AutocompleteUser
            options={friend.map(option => ({
              id: option?.id,
              label: option.title,
              url: option.url
            }))}
            handleChange={(e, value) =>
              setDataFamily(prev => ({
                ...prev,
                partner_id: value?.id
              }))
            }
            value={friend
              .map(option => ({
                id: option?.id,
                label: option.title,
                url: option.url
              }))
              .find(option => option.id === dataFamily.partner_id)}
          />
        )}
        <div style={{ height: 10 }}></div>
        <ButtonOption
          label={
            <div
              style={{
                display: 'flex',
                width: '100%',
                alignItems: 'center',
                justifyContent: 'space-between'
              }}
            >
              <Typography>Chọn mối quan hệ của bạn là gì đối với họ</Typography>
            </div>
          }
          type={'fullWidth'}
          buttonDisplay={
            <div
              style={{
                display: 'flex',
                width: '100%',
                alignItems: 'center',
                justifyContent: 'space-between'
              }}
            >
              <Typography>
                {
                  familyCategories?.find(
                    (i: any) =>
                      i.id === dataFamily['family_relationship_category_id']
                  )?.label
                }
              </Typography>
            </div>
          }
          options={familyCategories}
          optionSelected={familyCategories?.find(
            (i: any) => i.id === dataFamily['family_relationship_category_id']
          )}
          setOptionSelected={item => {
            setDataFamily(prev => ({
              ...prev,
              family_relationship_category_id: item.id
            }));
          }}
          style={{
            width: '100%',
            display: 'flex',
            justifyContent: 'flex-start'
          }}
        />
      </>
    );
  };
  const renderFormEdit = (el: any) => {
    return (
      <>
        <div style={{ marginTop: 8 }}>
          {el.type === 'location' ? (
            <Autocomplete
              key={'autocomplete_location'}
              value={
                dataUpdate[el?.isRenderButton]?.title
                  ? dataUpdate[el?.isRenderButton].title
                  : dataUpdate[el?.isRenderButton]
              }
              freeSolo
              options={locationOptions || ['']}
              getOptionLabel={(option: any) => {
                if (typeof option === 'string') {
                  return option;
                }
                if (option.inputValue) {
                  return option.inputValue;
                }
                return option.title;
              }}
              onChange={(event, value: any) => {
                if (typeof value === 'string') {
                  setDataUpdate(prev => ({
                    ...prev,
                    [el?.isRenderButton]: value
                  }));
                } else {
                  setDataUpdate(prev => ({
                    ...prev,
                    [el?.isRenderButton]: value
                  }));
                }
              }}
              onInputChange={(event, newValue: any, reason) => {
                handleInputChange(newValue, el, reason);
              }}
              renderOption={(props, option) => (
                <li {...props}>
                  <Grid className={classes.itemFlex}>
                    <img
                      src={
                        option.avatar_media
                          ? option.avatar_media.preview_url
                          : avatarDefault
                      }
                      className={classes.listAvatar}
                      alt="avatar"
                    />
                    <Typography>{option.title}</Typography>
                  </Grid>
                </li>
              )}
              renderInput={params => (
                <TextField
                  {...params}
                  label="Chọn địa chỉ"
                  inputProps={{
                    ...params.inputProps,
                    style: {
                      paddingRight: '80px'
                    }
                  }}
                />
              )}
            />
          ) : el.type === 'textField' ? (
            <div className={classes.listButtons}>
              {el?.index === 'account_web_link' && Array.isArray(el?.text) ? (
                el?.text?.map(text => (
                  <TextInput
                    value={
                      dataUpdate?.[el?.index].find(i => i?.id === text?.id)?.url
                    }
                    action={textField => {
                      setDataUpdate(prev => ({
                        ...prev,
                        [el?.index]: prev[el?.index].map(e =>
                          e.id === text.id
                            ? {
                                ...e,
                                url: textField
                              }
                            : e
                        )
                      }));
                    }}
                    placeholder="Nhập thông tin"
                    style={{ marginTop: '10px' }}
                  />
                ))
              ) : el?.index === 'account_social' && Array.isArray(el?.text) ? (
                el?.text?.map((t, number) => (
                  <div className={classes.listSocial}>
                    <TextInput
                      value={
                        dataUpdate?.[el?.index].find(e => e?.id === t?.id)?.text
                      }
                      action={textField => {
                        setDataUpdate(prev => ({
                          ...prev,
                          [el?.index]: prev[el?.index].map(d =>
                            d.id === t.id
                              ? {
                                  ...d,
                                  text: textField
                                }
                              : d
                          )
                        }));
                      }}
                      placeholder="Nhập thông tin"
                      style={{ marginTop: '10px' }}
                    />
                    <>
                      <IconButtonOptions
                        name={
                          buttonSocial?.find(
                            icon =>
                              icon.id ===
                              dataUpdate[el?.index][number]?.social_category_id
                          )?.name
                        }
                        options={[
                          buttonSocial.map((items: any) => ({
                            ...items,
                            title: null,
                            label: items.name,
                            checkbox: true,
                            action: () => {
                              setNameSocial(prev =>
                                prev?.map((el, i) =>
                                  i === number
                                    ? {
                                        name: items?.name,
                                        social_category_id: items?.id
                                      }
                                    : {
                                        name: el?.name,
                                        social_category_id:
                                          el?.social_category_id
                                      }
                                )
                              );
                              setDataUpdate(prev => {
                                return {
                                  ...prev,
                                  [el?.index]: prev[el?.index].map(il =>
                                    il.id === t.id
                                      ? {
                                          ...il,
                                          social_category_id: items?.id
                                        }
                                      : il
                                  )
                                };
                              });
                            }
                          }))
                        ]}
                        openPopup={true}
                        style={{
                          width: '23%',
                          marginLeft: '20px',
                          height: '44px',
                          marginTop: '10px',
                          marginRight: '0px'
                        }}
                        optionCheckDefault={
                          buttonSocial?.find(
                            icon =>
                              icon.id ===
                              dataUpdate[el?.index][number]?.social_category_id
                          )?.id
                        }
                      />
                    </>
                  </div>
                ))
              ) : (
                <div>
                  <TextInput
                    value={dataUpdate?.[el?.index]}
                    action={textField => {
                      if (
                        el?.index !== 'account_web_link' &&
                        el?.index !== 'account_social'
                      ) {
                        const trimmedTextField =
                          el?.index === 'phone_number'
                            ? textField
                            : textField.trimStart().replace(/^\s+/, '');
                        setDataUpdate(prev => ({
                          ...prev,
                          [el?.index]: trimmedTextField
                        }));
                      }
                    }}
                    placeholder={
                      el?.index === 'phone_number'
                        ? 'Nhập số điện thoại...'
                        : el?.index === 'other_name'
                        ? 'Nhập biệt danh...'
                        : 'Nhập thông tin...'
                    }
                    type={el?.index === 'phone_number' ? 'number' : 'text'}
                  />
                </div>
              )}
            </div>
          ) : el.type === 'gender' ? (
            <>
              <div style={{ width: '100%' }}>
                <ButtonOption
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    width: '100%'
                  }}
                  buttonDisplay={
                    dataUpdate?.gender === 'male'
                      ? 'Nam'
                      : dataUpdate?.gender === 'female'
                      ? 'Nữ'
                      : 'Khác'
                  }
                  options={genderOptions}
                  optionSelected={genderOptions?.find(
                    (el: any) => el.id === dataUpdate.gender
                  )}
                  setOptionSelected={item => {
                    setDataUpdate(prev => ({
                      ...prev,
                      gender: item.id
                    }));
                  }}
                />
              </div>
            </>
          ) : el.type === 'date' ? (
            <>
              <div style={{ margin: 10 }}>
                <div
                  className={classes.divMonth}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    width: 330,
                    justifyContent: 'space-between'
                  }}
                >
                  <div style={{ display: 'flex' }}>
                    <ButtonOption
                      label="Chọn ngày"
                      buttonDisplay={`Ngày ${dataUpdate.birth_date}`}
                      options={optionDate}
                      optionSelected={optionDate?.find(
                        (i: any) => i.id === +dataUpdate.birth_date
                      )}
                      setOptionSelected={item => {
                        setDataUpdate(prev => ({
                          ...prev,
                          birth_date: item.id
                        }));
                      }}
                      style={{ width: '130px' }}
                      stypePopper={{
                        width: '130px',
                        maxHeight: '300px',
                        overflow: 'hidden auto',
                        border: '1px solid #d4d6dc'
                      }}
                    />
                    <ButtonOption
                      label="Chọn tháng"
                      buttonDisplay={`Tháng  ${dataUpdate.birth_month}`}
                      options={optionMonth}
                      optionSelected={optionMonth?.find(
                        (i: any) => i.id === +dataUpdate.birth_month
                      )}
                      setOptionSelected={item => {
                        setDataUpdate(prev => ({
                          ...prev,
                          birth_month: item.id
                        }));
                      }}
                      style={{ width: '130px' }}
                      stypePopper={{
                        width: '130px',
                        maxHeight: '300px',
                        overflow: 'hidden auto',
                        border: '1px solid #d4d6dc'
                      }}
                    />
                  </div>
                  <Visibility
                    classNameVisibility={classes.ButtonVisibility}
                    visibility={
                      visibility?.find(item => item.field === 'birth_date')
                        ?.visibility ?? 'public'
                    }
                    handleAction={item => {
                      setVisibility(prev => {
                        let filterDate = prev.filter(
                          item =>
                            item.field !== 'birth_date' &&
                            item.field !== 'birth_month'
                        );
                        return [
                          ...filterDate,
                          { field: 'birth_date', visibility: item },
                          { field: 'birth_month', visibility: item }
                        ];
                      });
                    }}
                    listVisibility={listVisibility}
                    styleVisibility={{
                      width: '130px',
                      height: '36px'
                    }}
                  />
                </div>
                <div style={{ height: 10 }}></div>
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    width: 418,
                    justifyContent: 'space-between'
                  }}
                  className={classes.divYear}
                >
                  <ButtonOption
                    label="Chọn năm"
                    buttonDisplay={`Năm ${dataUpdate.birth_year}`}
                    options={optionYear}
                    optionSelected={optionYear?.find(
                      (i: any) => i?.id === +dataUpdate.birth_year
                    )}
                    setOptionSelected={item => {
                      setDataUpdate(prev => ({
                        ...prev,
                        birth_year: item.id
                      }));
                    }}
                    style={{ width: '130px' }}
                    stypePopper={{
                      width: '130px',
                      maxHeight: '300px',
                      overflow: 'hidden auto',
                      border: '1px solid #d4d6dc'
                    }}
                  />

                  <Visibility
                    classNameVisibility={classes.ButtonVisibility}
                    visibility={
                      visibility?.find(item => item.field === 'birth_year')
                        ?.visibility ?? 'public'
                    }
                    handleAction={item => {
                      handleVisibility('birth_year', item);
                    }}
                    listVisibility={listVisibility}
                    styleVisibility={{
                      width: '130px',
                      height: '36px',
                      marginTop: '10px'
                    }}
                  />
                </div>
                <div style={{ height: 10 }}></div>
              </div>
              {/* <div style={{ height: 10 }}></div> */}
            </>
          ) : el.type === 'family' ? (
            <>
              <div style={{ width: '100%' }}>
                {uniqueFamily?.map((i: any, index) => {
                  return i.id === selectedFamily ? (
                    <>
                      {renderAutoComplete()}
                      {renderCommon(el.index, el.isRenderButton)}
                    </>
                  ) : (aboutUser?.id === meInfo?.id &&
                      i.status !== 'rejected') ||
                    i.status === 'approved' ? (
                    renderFamilyCommon(i, el)
                  ) : null;
                })}
                {activity === 'add' ? (
                  <>
                    {renderAutoComplete()}
                    {renderCommon(el.index, el.isRenderButton)}
                  </>
                ) : null}
              </div>
            </>
          ) : (
            <>
              <ButtonOption
                label={
                  <div
                    style={{
                      display: 'flex',
                      width: '100%',
                      alignItems: 'center',
                      justifyContent: 'space-between'
                    }}
                  >
                    <Typography>Chọn mối quan hệ</Typography>
                  </div>
                }
                type={'fullWidth'}
                buttonDisplay={
                  <div
                    style={{
                      display: 'flex',
                      width: '100%',
                      alignItems: 'center',
                      justifyContent: 'space-between'
                    }}
                  >
                    <Typography>
                      {
                        (el.type === 'relative'
                          ? relationshipCategories
                          : familyCategories
                        )?.find(
                          (i: any) =>
                            i.id ===
                            (el.type === 'relative'
                              ? dataRelationship['relationship_category']?.id
                              : dataFamily['family_relationship_category_id'])
                        )?.label
                      }
                    </Typography>
                  </div>
                }
                options={
                  el.type === 'relative'
                    ? relationshipCategories
                    : familyCategories
                }
                optionSelected={(el.type === 'relative'
                  ? relationshipCategories
                  : familyCategories
                )?.find(
                  (i: any) =>
                    i.id ===
                    (el.type === 'relative'
                      ? dataRelationship['relationship_category']?.id
                      : dataFamily['family_relationship_category_id'])
                )}
                setOptionSelected={item => {
                  if (el.type === 'relative') {
                    setDataRelationship(prev => ({
                      ...prev,
                      relationship_category: item
                    }));
                  } else {
                    setDataFamily(prev => ({
                      ...prev,
                      family_relationship_category_id: item.id
                    }));
                  }
                }}
                style={{
                  width: '100%',
                  display: 'flex',
                  justifyContent: 'flex-start'
                }}
              />
              {relationshipCategories?.find(
                (i: any) => i.id === dataRelationship.relationship_category?.id
              )?.has_partner &&
                el.type !== 'family' && (
                  <>
                    <div style={{ height: 10 }}></div>
                    {isShowAutocompleteUser && (
                      <AutocompleteUser
                        options={friend.map(option => ({
                          id: option?.id,
                          label: option.title,
                          url: option.url
                        }))}
                        value={friend
                          .map(option => ({
                            id: option?.id,
                            label: option.title,
                            url: option.url
                          }))
                          .find(
                            option => option.id === dataRelationship.partner?.id
                          )}
                        handleChange={(e, value) => {
                          setDataRelationship(prev => ({
                            ...prev,
                            partner: value
                          }));
                        }}
                      />
                    )}
                  </>
                )}
              <div style={{ height: 10 }}></div>
              {el.type !== 'family' && (
                <div style={{ display: 'flex', alignItems: 'center' }}>
                  <ButtonOption
                    label={
                      <div
                        style={{
                          display: 'flex',
                          width: '100%',
                          alignItems: 'center',
                          justifyContent: 'space-between'
                        }}
                      >
                        <Typography>Năm</Typography>
                      </div>
                    }
                    buttonDisplay={`Năm ${dataRelationship.year || ''}`}
                    options={optionYear}
                    optionSelected={optionYear?.find(
                      (i: any) => i?.id === +dataRelationship.year
                    )}
                    setOptionSelected={item => {
                      setDataRelationship(prev => ({
                        ...prev,
                        year: item.id === 0 ? null : item.id,
                        month: null,
                        date: null
                      }));
                    }}
                    stypePopper={{
                      width: '200px',
                      maxHeight: '300px',
                      overflow: 'hidden auto'
                    }}
                  />
                  {dataRelationship.year ? (
                    <ButtonOption
                      label={
                        <div
                          style={{
                            display: 'flex',
                            width: '100%',
                            alignItems: 'center',
                            justifyContent: 'space-between'
                          }}
                        >
                          <Typography>Tháng</Typography>
                        </div>
                      }
                      buttonDisplay={`Tháng ${dataRelationship.month || ''}`}
                      options={optionMonth}
                      optionSelected={optionMonth?.find(
                        (i: any) => i.id === +dataRelationship.month
                      )}
                      setOptionSelected={item => {
                        setDataRelationship(prev => ({
                          ...prev,
                          month: item.id === 0 ? null : item.id,
                          date: null
                        }));
                      }}
                      stypePopper={{
                        width: '200px',
                        maxHeight: '300px',
                        overflow: 'hidden auto'
                      }}
                    />
                  ) : null}
                  {dataRelationship.month ? (
                    <ButtonOption
                      label={
                        <div
                          style={{
                            display: 'flex',
                            width: '100%',
                            alignItems: 'center',
                            justifyContent: 'space-between'
                          }}
                        >
                          <Typography>Ngày</Typography>
                        </div>
                      }
                      buttonDisplay={`Ngày ${dataRelationship.date || ''}`}
                      options={optionDate}
                      optionSelected={optionDate?.find(
                        (i: any) => i.id === +dataRelationship.date
                      )}
                      setOptionSelected={item => {
                        setDataRelationship(prev => ({
                          ...prev,
                          date: item.id === 0 ? null : item.id
                        }));
                      }}
                      stypePopper={{
                        width: '200px',
                        maxHeight: '300px',
                        overflow: 'hidden auto'
                      }}
                    />
                  ) : null}
                </div>
              )}
              <div style={{ height: 10 }}></div>
            </>
          )}
        </div>
        {el.type !== 'family'
          ? renderCommon(el.index, el.isRenderButton)
          : null}
      </>
    );
  };

  const renderFormSocial = (el: any) => {
    const inputType = el?.index;
    return (
      <>
        {renderInfor(el)}
        {isUpdate[el?.isRenderButton]
          ? Array.from({
              length:
                inputType === 'account_web_link'
                  ? listInputWeb
                  : listInputSocial
            }).map((_, index) => (
              <div>
                {inputType === 'account_web_link' ? (
                  <>
                    <TextInput
                      value={valueWeb?.[index]?.url || ''}
                      action={valueWeb => {
                        handleChange(valueWeb, index, 'account_web_link');
                      }}
                      placeholder="Nhập thông tin"
                      style={{ marginTop: '10px' }}
                    />
                    <Typography color="red" marginTop="5px" fontSize="13px">
                      {valueWeb.find((linkWeb, i) => i === index).isError &&
                        'Đường dẫn liên kết không thể vượt quá 200 kí tự'}
                    </Typography>
                  </>
                ) : (
                  inputType === 'account_social' && (
                    <>
                      <div className={classes.listSocial}>
                        <TextInput
                          value={valueSocial?.[index]?.text || ''}
                          placeholder="Nhập thông tin"
                          action={valueSocial => {
                            handleChange(valueSocial, index, 'account_social');
                          }}
                          style={{ marginTop: '10px' }}
                        />
                        <IconButtonOptions
                          name={
                            nameSocial?.find((il, number) => number === index)
                              ?.name
                          }
                          options={[
                            buttonSocial.map((items: any) => ({
                              ...items,
                              title: null,
                              label: items.name,
                              checkbox: true,
                              action: () => {
                                setNameSocial(prev =>
                                  prev?.map((el, i) =>
                                    i === index
                                      ? {
                                          name: items?.name,
                                          social_category_id: items?.id
                                        }
                                      : {
                                          name: el?.name,
                                          social_category_id:
                                            el?.social_category_id
                                        }
                                  )
                                );
                              }
                            }))
                          ]}
                          openPopup={true}
                          style={{
                            width: '23%',
                            marginLeft: '20px',
                            height: '44px',
                            marginTop: '10px',
                            marginRight: '0px'
                          }}
                          styleNameButton={{ color: 'text.primary' }}
                          optionCheckDefault={1}
                        />
                      </div>
                      <Typography color="red" marginTop="5px" fontSize="13px">
                        {valueSocial.find((social, i) => i === index)
                          ?.isError &&
                          'Đường dẫn liên kết không thể vượt quá 150 kí tự'}
                      </Typography>
                    </>
                  )
                )}
              </div>
            ))
          : null}
        {(inputType === 'account_social' || inputType === 'account_web_link') &&
          aboutUser?.id === meInfo?.id &&
          renderButton(el.key, el.index, el)}
        {el.type !== 'family' && isUpdate[el?.isRenderButton]
          ? renderCommon(el.index, el.isRenderButton, inputType)
          : null}
      </>
    );
  };

  const renderCommon = (index: any, renderButton: any, type: string) => {
    const isDisabled =
      (index == 'relationship' &&
        (!dataRelationship.year ||
          !dataRelationship.month ||
          !dataRelationship.date)) ||
      (type === 'account_web_link' && webError) ||
      (type === 'account_social' && socialError);
    return (
      <div
        style={
          index !== 'date'
            ? {
                display: 'flex',
                justifyContent: 'space-between',
                marginTop: '8px'
              }
            : { display: 'flex', justifyContent: 'flex-end', marginTop: '8px' }
        }
      >
        {index !== 'date' ? (
          <Visibility
            classNameVisibility={classes.ButtonVisibility}
            styleVisibility={{
              height: 36
            }}
            visibility={
              index === 'relationship'
                ? dataRelationship['visibility'] ?? 'public'
                : index === 'family'
                ? dataFamily['visibility'] ?? 'public'
                : visibility?.find((i: any) => i.field === index)?.visibility ??
                  'public'
            }
            handleAction={
              index === 'relationship'
                ? item => {
                    setDataRelationship(prev => ({
                      ...prev,
                      visibility: item ?? 'public'
                    }));
                  }
                : index === 'family'
                ? item => {
                    setDataFamily(prev => ({
                      ...prev,
                      visibility: item
                    }));
                  }
                : item => {
                    const itemVisibility = visibility.filter(
                      item => item.field === index
                    );
                    if (itemVisibility.length) {
                      handleVisibility(index, item);
                    } else {
                      setVisibility(prev => [
                        ...prev,
                        { field: index, visibility: item }
                      ]);
                    }
                  }
            }
            listVisibility={listVisibility}
          />
        ) : null}
        <div style={{ display: 'flex', alignItems: 'center' }}>
          <ButtonInherit
            label="Hủy"
            style={{ margin: '0px 0px 0px 5px' }}
            action={() => {
              setUserSelected({});
              setOpenEdit(false);
              setRelationshipSelected(null);
              setIsUpdate(prev => ({
                ...prev,
                [renderButton]: false
              }));
              setIsLoading(prev => ({
                ...prev,
                [renderButton]: false
              }));
              if (renderButton === 'isAccountWebLink') {
                setListInputWeb(0);
                setValueWeb([]);
              } else if (renderButton === 'isAccountSocial') {
                setListInputSocial(0);
                setValueSocial([]);
                setNameSocial([]);
              }
              setDataUpdate({
                place_live: {
                  ...aboutUser?.general_information?.place_live,
                  title: aboutUser?.general_information?.place_live?.title
                    ? aboutUser?.general_information?.place_live?.title
                    : dataUpdate.place_live.title ?? ''
                },
                hometown: {
                  ...aboutUser?.general_information?.hometown,
                  title: aboutUser?.general_information?.hometown?.title
                    ? aboutUser?.general_information?.hometown?.title
                    : dataUpdate.hometown.title ?? ''
                },
                address: aboutUser?.general_information?.address,
                gender: aboutUser?.general_information?.gender,
                birth_date: aboutUser?.general_information?.birth_date,
                birth_month: aboutUser?.general_information?.birth_month,
                birth_year: aboutUser?.general_information?.birth_year,
                other_name: aboutUser?.general_information?.other_name,
                phone_number: aboutUser?.general_information?.phone_number,
                description: aboutUser?.general_information?.description,
                account_web_link:
                  aboutUser?.general_information?.account_web_link,
                account_social: aboutUser?.general_information?.account_social
              });
              setVisibility(
                aboutUser?.general_information?.account_display_fields
              );
              setDataRelationship({
                relationship_category:
                  aboutUser?.account_relationship?.relationship_category,
                visibility:
                  aboutUser?.account_relationship?.visibility ?? 'public',
                partner: aboutUser?.account_relationship?.partner,
                start_date: aboutUser?.account_relationship?.start_date,
                year: new Date(
                  aboutUser?.account_relationship?.start_date
                ).getFullYear(),
                month:
                  new Date(
                    aboutUser?.account_relationship?.start_date
                  ).getMonth() + 1,
                date: new Date(
                  aboutUser?.account_relationship?.start_date
                ).getDate()
              });
              setDataFamily({
                family_relationship_category_id: null,
                visibility: 'public',
                partner_id: null,
                start_date: null
              });
            }}
          ></ButtonInherit>
          <ButtonInherit
            label="Xong"
            action={() => {
              setIsLoading(prev => ({
                ...prev,
                [renderButton]: true
              }));

              if (index === 'relationship') {
                handleEditRelationship(index, renderButton);
              } else if (index === 'family') {
                if (activity === 'add') {
                  handleUpdateFamily(dataFamily);
                } else {
                  handlePatchFamily(dataFamily, selectedFamily);
                }
              } else {
                handleUpdateUser(index, renderButton);
              }
            }}
            disabled={isDisabled}
            loading={isLoading[renderButton] ? true : false}
            color={buttonColor.backgroundColor}
            style={{ margin: '0px 0px 0px 5px' }}
          />
        </div>
      </div>
    );
  };
  const filterAction = listMoreAction.filter((el: any) => {
    if (userSelected && userSelected.type !== 'family') {
      return el.key !== 'delete';
    } else {
      return true;
    }
  });

  return (
    <React.Fragment>
      <Typography style={{ fontWeight: 500, fontSize: 17 }}>{text}</Typography>

      <List sx={{ width: '100%', paddingTop: 0 }}>
        {listInfo?.length
          ? listInfo.map((el: any, index) =>
              (el?.index === 'account_web_link' ||
                el?.index === 'account_social') &&
              !openEdit
                ? renderFormSocial(el)
                : isUpdate[el.isRenderButton] === true
                ? renderFormEdit(el)
                : renderInfor(el)
            )
          : null}
      </List>
      {anchorEl && (
        <MenuAction
          anchorEl={anchorEl}
          openPopper={openPopper}
          setOpenPopper={setOpenPopper}
          handleCloseMenu={handleCloseMenu}
          listMenu={filterAction}
        />
      )}
      {openConfirm && (
        <DialogConfirm
          open={openConfirm}
          title="Thông báo không hợp lệ"
          text={textError}
          labelButton="OK"
          alignText="center"
          action={() => {
            setOpenConfirm(false);
            setIsLoading(prev => ({
              ...prev,
              [userSelected.isRenderButton]: false
            }));
          }}
          notCancel={true}
        />
      )}
      {openSnackbar && (
        <SnackbarNotification
          open={openSnackbar}
          setOpen={setOpenSnackbar}
          code={noti?.code}
          message={noti?.message}
        />
      )}
    </React.Fragment>
  );
}
