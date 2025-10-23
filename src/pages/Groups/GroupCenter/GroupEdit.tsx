/* eslint-disable prettier/prettier */ import ArrowDropDownIcon from '@mui/icons-material/ArrowDropDown';
import {
  Box,
  Collapse,
  Divider,
  FormControl,
  InputBase,
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
  Theme,
  Typography
} from '@mui/material';
import { makeStyles } from '@mui/styles';
import React from 'react';

import FormHelperText from '@mui/material/FormHelperText';
import { alpha, styled } from '@mui/material/styles';
import { useDispatch, useSelector } from 'react-redux';
import { groupCategoryApi, updateGroupApi } from 'src/apis/socialGroup';
import ButtonInherit from 'src/components/Button/ButtonInherit';
import ButtonOptions from 'src/components/Button/ButtonOptions';
import IconButtonOptions from 'src/components/Button/IconButtonOption';
import InputSelect from 'src/components/Input/InputSelect';
import SnackbarNotification from 'src/components/Snackbar/SnackbarSocial';
import { boxShadow, buttonColor } from 'src/constants/styles';
import { getGroupDetailReq } from 'src/store/action/socialGroupAction';
import * as Yup from 'yup';

import { ExpandLess } from '@mui/icons-material';
import { useFormik } from 'formik';
import _ from 'lodash';
import { useHistory } from 'react-router-dom';
import { RegText } from 'src/common/string';

const useStyles = makeStyles((theme: Theme) => ({
  wrapHeader: {
    borderRadius: 10,
    padding: '10px 10px 0px 10px',
    width: '600px',
    marginBottom: '20px'
  },
  textHelp: {
    color: '#65676b',
    fontSize: 11,
    fontFamily: 'inherit'
  }
}));

const BootstrapInput = styled(InputBase)(({ theme }) => ({
  'label + &': {
    marginTop: theme.spacing(3)
  },
  '& .MuiInputBase-input': {
    borderRadius: 10,
    position: 'relative',
    border: '1px solid #ced4da',
    fontSize: 16,
    padding: '10px 12px',
    transition: theme.transitions.create([
      'border-color',
      'background-color',
      'box-shadow'
    ]),
    // Use the system font instead of the default Roboto font.
    fontFamily: [
      '-apple-system',
      'BlinkMacSystemFont',
      '"Segoe UI"',

      'Roboto',
      '"Helvetica Neue"',
      'Arial',
      'sans-serif',
      '"Apple Color Emoji"',
      '"Segoe UI Emoji"',
      '"Segoe UI Symbol"'
    ].join(','),
    '&:focus': {
      boxShadow: `${alpha(theme.palette.primary.main, 0.25)} 0 0 0 0.2rem`,
      borderColor: theme.palette.primary.main
    }
  }
}));

const GroupEdit = () => {
  const classes = useStyles();
  const dispatch = useDispatch();
  const history = useHistory();
  const groupSelected =
    useSelector((state: any) => state.groupReducer.groupSelected) || {};
  const [openSnackbar, setOpenSnackbar] = React.useState(false);
  const [errorTag, setErrorTag] = React.useState(false);
  const [dataSetting, setDataSetting] = React.useState<any>({
    requires_post_approval: true
  });
  const [collapseGroupSetting, setCollapseGroupSetting] = React.useState({
    collapseNameDescription: false,
    collapseCategoryTag: false,
    collapsePrivacy: false,
    collapseUsername: false,
    collapsePostRole: false,
    collapseAppropveRole: false
  });
  const [nameActionSelected, setNameActionSelected] = React.useState('');
  const [isLoading, setIsLoading] = React.useState(false);
  const [usernameGroup, setUsernameGroup] = React.useState('');
  const [categories, setCategories] = React.useState<any>([]);
  const [callAPISucces, setCallAPISucces] = React.useState<boolean>(false);
  const [noti, setNoti] = React.useState<any>({
    code: 200,
    message: ''
  });

  const isNumeric = str => {
    return /^\d+$/.test(str);
  };

  const set_data_api = () => {
    //get data group
    if (Object.keys(groupSelected).length) {
      setDataSetting({
        ...dataSetting,
        requires_post_approval: groupSelected?.requires_post_approval
      });
    }

    if (groupSelected && Object.keys(groupSelected).length) {
      let dataGroup: any = {
        title: groupSelected.title,
        id: groupSelected.id,
        description: groupSelected.description,
        group_category_id: groupSelected.category?.id + '' ?? '',
        cover_image: null,
        is_private: groupSelected.is_private,
        is_visible: groupSelected.is_visible,
        tags: groupSelected.tags?.join(', '),
        username: groupSelected.username || '',
        post_permission_setting: groupSelected.post_permission_setting,
        post_approval_setting: groupSelected.post_approval_setting
      };
      setUsernameGroup(
        groupSelected.username ? groupSelected.username : groupSelected.id
      );

      formik.setValues(dataGroup);
    }
  };

  React.useEffect(() => {
    set_data_api();
  }, [JSON.stringify(groupSelected)]);

  React.useEffect(() => {
    //action khi Hủy
    //sau khi đóng Collapse mới cập nhật lại dữ liệu
    const timeOut = setTimeout(() => {
      set_data_api();
    }, 500);

    //action khi Lưu
    //clear Timeout nếu không sau khi update. Mở lại Collapse cần chờ 500 mới update lại tên trong textarena
    if (callAPISucces) {
      clearTimeout(timeOut);
      setCallAPISucces(false);
    }

    return () => {
      clearTimeout(timeOut);
    };
  }, [collapseGroupSetting]);

  const validationSchema = Yup.object({
    username: Yup.string()
      .matches(
        /^[a-zA-Z0-9]+$/,
        'Phải chứa ít nhất một ký tự trong bảng chữ cái viết liền không dấu.'
      )
      .matches(RegText, 'Địa chỉ web không được chứa ký tự đặc biệt')
      .max(50, 'Địa chỉ web không được vượt quá 50 ký tự!')
      .min(5, 'Độ dài tối thiểu là 5 ký tự.'),
    title: Yup.string()
      .required('Tên nhóm là bắt buộc')
      // .matches(RegText, 'Tên nhóm không được chứa ký tự đặc biệt')
      .min(5, 'Tên của nhóm phải lớn hơn 5 ký tự')
      .max(80, 'Tên của nhóm phải nhỏ hơn 80 ký tự'),
    description: Yup.string().max(3000, 'Mô tả không được vượt quá 3000 kí tự'),
    tags: Yup.string().required('Đây là trường bắt buộc')
  });

  const formik = useFormik({
    initialValues: {
      title: '',
      id: '',
      description: '',
      group_category_id: '',
      cover_image: null,
      is_private: false,
      is_visible: true,
      tags: '',
      username: '',
      post_approval_setting: 'NONE', // Ai được quyền đăng bài, ADMIN_ONLY chỉ admin mới được đăng, NONE mọi người đều được đăng
      post_permission_setting: 'NONE' // ADMIN_ONLY nghĩa là bật phê duyệt bài viết, NONE bỏ phê duyệt bài viết, bài viết cần phê duyệt sẽ vào danh sách chờ
    },
    validationSchema: validationSchema,
    onSubmit: (values: any) => {
      let id = values.cover_image?.file?.id;
      let data = values;
      if (id) {
        data = {
          ...data,
          cover_image: {
            id: values.cover_image.file.id,
            show_url: values.cover_image.file?.show_url,
            status: '',
            files: ''
          }
        };
      }

      if (formik.values.username === '') {
        data = {
          ...data,
          username: groupSelected.id
        };
      }
      updateGroupAction(data);
    }
  });

  const updateGroupAction = async data => {
    try {
      let response: any;
      response = await updateGroupApi(groupSelected.id, data);
      if (response.status === 200) {
        setIsLoading(false);
        setCallAPISucces(true);
        dispatch(getGroupDetailReq(groupSelected.id, ''));
        setOpenSnackbar(true);
        setNoti({
          code: 200,
          message: 'Cập nhật dữ liệu thành công'
        });
        setTimeout(() => {
          history.replace(`/group/${usernameGroup}/setting_group`);
        }, 1000);
        handleCloseCollapseGroupSetting(nameActionSelected);
      }
    } catch (error: any) {
      setOpenSnackbar(true);
      setIsLoading(false);
      setNoti({
        code: 400,
        message: error.response.data.error
      });
      setUsernameGroup(
        groupSelected.username ? groupSelected.username : groupSelected.id
      );
    }
  };

  React.useEffect(() => {
    setUsernameGroup(
      formik.values.username ? formik.values.username : formik.values.id
    );
  }, [JSON.stringify(formik.values)]);

  React.useEffect(() => {
    fetchCategories();
  }, []);

  const fetchCategories = async () => {
    let response = await groupCategoryApi();
    if (response.status === 200) {
      setCategories(response.data);
    }
  };

  const handleOpenCollapseGroupSetting = collapseName => {
    setCollapseGroupSetting(pre => {
      let temp = _.cloneDeep(pre);
      temp[collapseName] = true;
      Object.keys(temp).forEach(function (key, index) {
        if (key !== collapseName) {
          temp[key] = false;
        }
      });
      return temp;
    });
  };

  const handleCloseCollapseGroupSetting = collapseName => {
    setCollapseGroupSetting(pre => {
      let temp = _.cloneDeep(pre);
      temp[collapseName] = false;
      return temp;
    });
  };

  const optionPrivacy = [
    {
      id: 'public',
      label: 'Công khai',
      description: 'Bất kì ai cũng có thể tìm thấy nhóm',
      icon: 'fas fa-globe-americas',
      styleIcon: { fontSize: '20px' },
      action: () => {
        formik.setFieldValue('is_private', false);
      }
    },
    {
      id: 'private',
      label: 'Riêng tư',
      icon: 'fas fa-lock-alt',
      description: 'Chỉ có các thành viên của nhóm mới xem được bài đăng',
      styleIcon: { fontSize: '20px' },
      action: () => {
        formik.setFieldValue('is_private', true);
      }
    }
  ];
  const optionHidden = [
    {
      id: 'show',
      label: 'Hiển thị',
      description: 'Ai cũng có thể tìm thấy nhóm này.',
      icon: 'fas fa-eye',
      styleIcon: { fontSize: '20px' },
      action: () => {
        formik.setFieldValue('is_visible', true);
      }
    },
    {
      id: 'hidden',
      label: 'Ẩn nhóm',
      description: 'Chỉ thành viên mới nhìn thấy nhóm này.',
      icon: 'fas fa-eye-slash',
      styleIcon: { fontSize: '20px' },
      action: () => {
        formik.setFieldValue('is_visible', false);
      }
    }
  ];

  const listGroupCustomize = [
    {
      label: 'Địa chỉ web',
      nameCollapse: 'collapseUsername',
      functionRenderCollapse: () => renderCustomUsername()
    }
  ];

  const listGroupSettings = [
    {
      label: 'Tên và mô tả',
      nameCollapse: 'collapseNameDescription',
      functionRenderCollapse: () => renderSettingNameDescription()
    },
    {
      label: 'Danh mục và tag',
      nameCollapse: 'collapseCategoryTag',
      functionRenderCollapse: () => renderSettingCategoryTag()
    },
    {
      label: 'Quyền riêng tư',
      nameCollapse: 'collapsePrivacy',
      functionRenderCollapse: () => renderSettingPrivacy()
    }
  ];

  const listGroupManageDiscussionContent = [
    {
      label: 'Ai có thể đăng',
      nameCollapse: 'collapsePostRole',
      functionRenderCollapse: () => renderManagePostRole()
    }
  ];

  const rolePost = [
    {
      key: 'all',
      icon: 'fas fa-users',
      label: 'Bất cứ ai trong nhóm',
      action: () => {
        formik.setFieldValue('post_approval_setting', 'NONE');
      }
    },
    {
      key: 'admin',
      icon: 'fas fa-user-shield',
      label: 'Chỉ có quản trị viên',
      action: () => {
        formik.setFieldValue('post_approval_setting', 'ADMIN_ONLY');
      }
    }
  ];

  const roleApprove = [
    {
      key: 'admin',
      icon: 'fas fa-lock',
      label:
        'Bài viết của thành viên phải được quản trị viên hoặc người kiểm duyệt phê duyệt',
      action: () => {
        formik.setFieldValue('post_permission_setting', 'ADMIN_ONLY');
      }
    },
    {
      key: 'all',
      icon: 'fas fa-lock-open',
      label: 'Thành viên có thể trực tiếp đăng bài lên nhóm',
      action: () => {
        formik.setFieldValue('post_permission_setting', 'NONE');
      }
    }
  ];

  const renderButton = type => {
    return (
      <div
        style={{
          display: 'flex',
          justifyContent: 'flex-end',
          margin: '10px 0px'
        }}
      >
        <ButtonInherit
          style={{
            // backgroundColor: 'button.primary.background',
            // color: buttonColor.backgroundColor,
            fontSize: '14px',
            fontWeight: 600,
            height: '36px'
          }}
          action={() => {
            handleCloseCollapseGroupSetting(type);
            if (type === 'collapseUsername') {
              setUsernameGroup(
                groupSelected.username
                  ? groupSelected.username
                  : groupSelected.id
              );
            }
            setIsLoading(false);
          }}
          label="Hủy"
        />
        <ButtonInherit
          style={{
            backgroundColor: isLoading
              ? 'white'
              : errorTag || Object.keys(formik.errors).length > 0
              ? '#c2c2c2'
              : buttonColor.backgroundColor,
            color: 'white',
            fontSize: '14px',
            fontWeight: 600,
            width: '100px',
            height: '36px',
            marginRight: '0px'
          }}
          // disabled={errorTag || Object.keys(formik.errors).length > 0}
          loading={isLoading}
          action={() => {
            formik.submitForm();
            setIsLoading(true);
            setNameActionSelected(type);
          }}
          label="Lưu"
        />
      </div>
    );
  };

  const renderSettingNameDescription = () => {
    return (
      <div style={{ width: '93%', marginLeft: '15px' }}>
        <FormControl style={{ width: '100%' }} variant="standard">
          <BootstrapInput
            fullWidth
            placeholder="Nhập tên nhóm mới..."
            name="title"
            value={formik.values.title}
            onChange={formik.handleChange}
          />
        </FormControl>
        {formik.errors.title && (
          <Typography
            className={classes.textHelp}
            sx={{ fontSize: 13, width: 340, color: 'red' }}
          >
            {formik.errors.title}
          </Typography>
        )}
        <FormControl style={{ width: '100%' }} variant="standard">
          <BootstrapInput
            multiline
            rows={5}
            fullWidth
            placeholder="Nhóm này nói về..."
            name="description"
            value={formik.values.description}
            onChange={formik.handleChange}
          />
        </FormControl>
        {formik.errors.description && (
          <Typography
            className={classes.textHelp}
            sx={{ fontSize: 13, width: 340, color: 'red' }}
          >
            {formik.errors.description}
          </Typography>
        )}
        {renderButton('collapseNameDescription')}
      </div>
    );
  };

  const renderSettingCategoryTag = () => {
    return (
      <div style={{ width: '93%', marginLeft: '15px' }}>
        <InputSelect
          formik={formik}
          field="group_category_id"
          options={categories?.map((item: any) => ({
            ...item,
            value: item.text
          }))}
        />
        <FormControl
          style={{ width: '100%', margin: '10px 0px' }}
          variant="standard"
        >
          <BootstrapInput
            fullWidth
            placeholder="Nhập ngăn cách nhau dấu phẩy"
            name="tags"
            value={formik.values.tags}
            onChange={formik.handleChange}
            onKeyPress={e => {
              if (e.key === ' ' && !formik.values.tags.endsWith(',')) {
                e.preventDefault();
                setErrorTag(true);
              } else {
                setErrorTag(false);
              }
            }}
          />

          {errorTag ? (
            <span style={{ fontSize: '14px', marginLeft: '5px', color: 'red' }}>
              Nhập ngăn cách nhau dấu phẩy.
            </span>
          ) : (
            formik.errors.tags && (
              <Typography
                className={classes.textHelp}
                sx={{ fontSize: 13, width: 340, color: 'red' }}
              >
                {formik.errors.tags}
              </Typography>
            )
          )}
        </FormControl>
        {renderButton('collapseCategoryTag')}
      </div>
    );
  };
  const renderSettingPrivacy = () => {
    return (
      <>
        <div style={{ marginLeft: '15px', width: '93%' }}>
          <p
            style={{
              fontSize: '12px',
              fontWeight: '400',
              marginBottom: '6px'
            }}
          >
            Chọn quyền riêng tư
          </p>
          <ButtonOptions
            options={optionPrivacy}
            endIcon={<ArrowDropDownIcon style={{ fontSize: '25px' }} />}
            width={'537px'}
            label={
              <ListItem>
                <ListItemIcon>
                  <i
                    style={{ fontSize: '20px' }}
                    className={
                      formik.values.is_private
                        ? 'fas fa-lock-alt'
                        : 'fas fa-globe-americas'
                    }
                  ></i>
                </ListItemIcon>
                <ListItemText
                  id="switch-list-label-bluetooth"
                  primary={formik.values.is_private ? 'Riêng tư' : 'Công khai'}
                  sx={{ color: 'text.primary' }}
                />
              </ListItem>
            }
            style={{
              '&:hover': {
                backgroundColor: 'button.primary.hover'
              },
              borderRadius: '8px',
              width: '100%',
              height: '50px !important',
              display: 'flex',
              justifyContent: 'space-between',
              marginBottom: '10px'
            }}
          />

          {formik.values.is_private && (
            <>
              <Typography style={{ fontSize: '12px', fontWeight: '400' }}>
                Ẩn nhóm
              </Typography>
              <ButtonOptions
                options={optionHidden}
                endIcon={<ArrowDropDownIcon style={{ fontSize: '25px' }} />}
                width={'537px'}
                label={
                  <ListItem>
                    <ListItemIcon>
                      <i
                        style={{ fontSize: '20px' }}
                        className={
                          formik.values.is_visible
                            ? 'fas fa-eye'
                            : 'fas fa-eye-slash'
                        }
                      ></i>
                    </ListItemIcon>
                    <ListItemText
                      id="switch-list-label-bluetooth"
                      primary={
                        formik.values.is_visible ? 'Hiển thị' : 'Ẩn nhóm'
                      }
                      sx={{ color: 'text.primary' }}
                    />
                  </ListItem>
                }
                style={{
                  '&:hover': {
                    backgroundColor: 'button.primary.hover'
                  },
                  borderRadius: '8px',
                  width: '100%',
                  height: '50px !important',
                  display: 'flex',
                  justifyContent: 'space-between'
                }}
              />
            </>
          )}
          {renderButton('collapsePrivacy')}
        </div>
      </>
    );
  };

  const renderGroupEdit = () => {
    return (
      <List
        style={{
          display: 'flex',
          flexDirection: 'column'
        }}
      >
        {listGroupSettings.map((el, index) => {
          return (
            <>
              <ListItem
                key={index}
                sx={{
                  borderRadius: '8px',
                  width: '100%'
                }}
              >
                <ListItemText
                  primary={
                    <b style={{ fontSize: '16px', fontWeight: 600 }}>
                      {el.label}
                    </b>
                  }
                />
                {collapseGroupSetting[el.nameCollapse] ? (
                  <IconButtonOptions
                    style={{
                      width: '30px',
                      height: '30px',
                      borderRadius: '15px'
                    }}
                    action={() =>
                      handleCloseCollapseGroupSetting(el.nameCollapse)
                    }
                    icon={<ExpandLess />}
                  />
                ) : (
                  <IconButtonOptions
                    style={{
                      width: '30px',
                      height: '30px',
                      borderRadius: '15px'
                    }}
                    action={() =>
                      handleOpenCollapseGroupSetting(el.nameCollapse)
                    }
                    icon={
                      <i
                        style={{ fontSize: '16px' }}
                        className="fa-solid fa-pen"
                      ></i>
                    }
                  />
                )}
              </ListItem>
              <Collapse
                in={collapseGroupSetting[el.nameCollapse]}
                timeout={500}
                unmountOnExit
                sx={{ width: '100%' }}
              >
                {el.functionRenderCollapse()}
              </Collapse>
              {index < listGroupSettings.length - 1 && <Divider />}
            </>
          );
        })}
      </List>
    );
  };
  const renderCustomUsername = () => {
    return (
      <div style={{ marginLeft: '15px', width: '93%' }}>
        <FormControl
          style={{ width: '100%', marginBottom: '10px' }}
          variant="standard"
        >
          <p
            style={{
              color: buttonColor.backgroundColor,
              fontSize: '16px',
              fontWeight: 400,
              wordBreak: 'break-word',
              marginBottom: '6px'
            }}
          >
            {window.location.origin}/group/{usernameGroup}
          </p>
          <BootstrapInput
            fullWidth
            placeholder="Địa chỉ web để người dùng truy cập nhóm nhanh chóng"
            name="username"
            defaultValue={
              !isNumeric(formik.values.username) ? formik.values.username : null
            }
            onChange={formik.handleChange}
          />
          {formik.errors.username && (
            <FormHelperText id="component-error-text" sx={{ color: '#f3425f' }}>
              {formik.errors.username}
            </FormHelperText>
          )}
        </FormControl>
        {renderButton('collapseUsername')}
      </div>
    );
  };

  const renderGroupCustomize = () => {
    return (
      <List
        style={{
          display: 'flex',
          flexDirection: 'column'
        }}
      >
        {listGroupCustomize.map((el, index) => {
          return (
            <>
              <ListItem
                key={index}
                sx={{
                  borderRadius: '8px',
                  width: '100%'
                }}
              >
                <ListItemText
                  primary={
                    <b style={{ fontSize: '16px', fontWeight: 600 }}>
                      {el.label}
                    </b>
                  }
                />
                {collapseGroupSetting[el.nameCollapse] ? (
                  <IconButtonOptions
                    style={{
                      width: '30px',
                      height: '30px',
                      borderRadius: '15px'
                    }}
                    action={() => {
                      handleCloseCollapseGroupSetting(el.nameCollapse);
                    }}
                    icon={<ExpandLess />}
                  />
                ) : (
                  <IconButtonOptions
                    style={{
                      width: '30px',
                      height: '30px',
                      borderRadius: '15px'
                    }}
                    action={() => {
                      handleOpenCollapseGroupSetting(el.nameCollapse);
                    }}
                    icon={
                      <i
                        style={{ fontSize: '16px' }}
                        className="fa-solid fa-pen"
                      ></i>
                    }
                  />
                )}
              </ListItem>
              <Collapse
                in={collapseGroupSetting[el.nameCollapse]}
                timeout="auto"
                unmountOnExit
                sx={{ width: '100%' }}
              >
                {el.functionRenderCollapse()}
              </Collapse>
              {index < listGroupCustomize.length - 1 && <Divider />}
            </>
          );
        })}
      </List>
    );
  };

  const renderManagePostRole = () => (
    <div style={{ marginLeft: '15px', width: '93%' }}>
      <Typography
        style={{ fontSize: '12px', fontWeight: '400', padding: '5px 0px' }}
      >
        Ai có thể đăng
      </Typography>
      <ButtonOptions
        options={rolePost}
        endIcon={<ArrowDropDownIcon style={{ fontSize: '25px' }} />}
        width={'537px'}
        label={
          <ListItem>
            <ListItemIcon>
              <i
                style={{ fontSize: '20px' }}
                className={
                  formik.values.post_approval_setting === 'NONE'
                    ? 'fas fa-users'
                    : 'fas fa-user-shield'
                }
              ></i>
            </ListItemIcon>
            <ListItemText
              id="switch-list-label-bluetooth"
              primary={
                <p
                  style={{
                    fontWeight: 400,
                    fontSize: '14px',
                    lineHeight: 1.2
                  }}
                >
                  {formik.values.post_approval_setting === 'NONE'
                    ? 'Bất cứ ai trong nhóm'
                    : 'Chỉ có quản trị viên'}
                </p>
              }
              sx={{ color: 'text.primary' }}
            />
          </ListItem>
        }
        style={{
          '&:hover': {
            backgroundColor: 'button.primary.hover'
          },
          borderRadius: '8px',
          width: '100%',
          height: '50px !important',
          display: 'flex',
          justifyContent: 'space-between',
          marginBottom: '20px'
        }}
      />
      {formik.values.post_approval_setting === 'NONE' && (
        <>
          <p
            style={{ fontSize: '12px', fontWeight: '400', padding: '5px 0px' }}
          >
            Phê duyệt mọi bài viết của thành viên
          </p>
          <ButtonOptions
            options={roleApprove}
            endIcon={<ArrowDropDownIcon style={{ fontSize: '25px' }} />}
            width={'537px'}
            label={
              <ListItem>
                <ListItemIcon>
                  <i
                    style={{ fontSize: '20px' }}
                    className={
                      formik.values.post_permission_setting === 'NONE'
                        ? 'fas fa-lock-open'
                        : 'fas fa-lock'
                    }
                  ></i>
                </ListItemIcon>
                <ListItemText
                  id="switch-list-label-bluetooth"
                  primary={
                    <p
                      style={{
                        fontWeight: 400,
                        fontSize: '14px',
                        lineHeight: 1.2
                      }}
                    >
                      {formik.values.post_permission_setting === 'NONE'
                        ? 'Thành viên có thể trực tiếp đăng bài lên nhóm'
                        : 'Bài viết của thành viên phải được quản trị viên hoặc người kiểm duyệt phê duyệt'}
                    </p>
                  }
                  sx={{ color: 'text.primary' }}
                />
              </ListItem>
            }
            labelStyle={{
              wordBreak: 'break-word',
              whiteSpace: 'initial'
            }}
            style={{
              '&:hover': {
                backgroundColor: 'button.primary.hover'
              },
              borderRadius: '8px',
              width: '100%',
              height: '50px !important',
              display: 'flex',
              justifyContent: 'space-between',
              marginBottom: '20px'
            }}
          />
        </>
      )}
      {renderButton('collapsePostRole')}
    </div>
  );

  const renderGroupManageDiscussionContent = () => {
    return (
      <List
        style={{
          display: 'flex',
          flexDirection: 'column'
        }}
      >
        {listGroupManageDiscussionContent.map((el, index) => {
          return (
            <>
              <ListItem
                key={index}
                sx={{
                  borderRadius: '8px',
                  width: '100%'
                }}
              >
                <ListItemText
                  primary={
                    <b style={{ fontSize: '16px', fontWeight: 600 }}>
                      {el.label}
                    </b>
                  }
                />
                {collapseGroupSetting[el.nameCollapse] ? (
                  <IconButtonOptions
                    style={{
                      width: '30px',
                      height: '30px',
                      borderRadius: '15px'
                    }}
                    action={() => {
                      handleCloseCollapseGroupSetting(el.nameCollapse);
                    }}
                    icon={<ExpandLess />}
                  />
                ) : (
                  <IconButtonOptions
                    style={{
                      width: '30px',
                      height: '30px',
                      borderRadius: '15px'
                    }}
                    action={() => {
                      handleOpenCollapseGroupSetting(el.nameCollapse);
                    }}
                    icon={
                      <i
                        style={{ fontSize: '16px' }}
                        className="fa-solid fa-pen"
                      ></i>
                    }
                  />
                )}
              </ListItem>
              <Collapse
                in={collapseGroupSetting[el.nameCollapse]}
                timeout="auto"
                unmountOnExit
                sx={{ width: '100%' }}
              >
                {el.functionRenderCollapse()}
              </Collapse>
              {index < listGroupManageDiscussionContent.length - 1 && (
                <Divider />
              )}
            </>
          );
        })}
      </List>
    );
  };

  return (
    <Box
      sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center' }}
    >
      {groupSelected.inactivate_reason ? (
        <Typography
          sx={{
            fontSize: 20,
            fontWeight: '500'
          }}
        >
          Nhóm này đang tạm dừng, không thể cài đặt nhóm
        </Typography>
      ) : (
        <>
          <Box
            className={classes.wrapHeader}
            sx={{ ...boxShadow, backgroundColor: 'background.primary' }}
          >
            <Typography variant="h6">
              <b>Thiết lập nhóm</b>
            </Typography>
            <div
              style={{
                marginTop: '-10px',
                display: 'flex',
                justifyContent: 'center',
                width: '100%'
              }}
            >
              <div style={{ width: '100%', height: '100%' }}>
                {renderGroupEdit()}
              </div>
            </div>
          </Box>

          <Box
            className={classes.wrapHeader}
            sx={{ ...boxShadow, backgroundColor: 'background.primary' }}
          >
            <Typography variant="h6">
              <b>Tùy chỉnh nhóm</b>
            </Typography>
            <div
              style={{
                marginTop: '-10px',
                display: 'flex',
                justifyContent: 'center',
                width: '100%'
              }}
            >
              <div style={{ width: '100%', height: '100%' }}>
                {renderGroupCustomize()}
              </div>
            </div>
          </Box>

          <Box
            className={classes.wrapHeader}
            sx={{ ...boxShadow, backgroundColor: 'background.primary' }}
          >
            <Typography variant="h6">
              <b>Quản lý nội dung thảo luận</b>
            </Typography>
            <div
              style={{
                marginTop: '-10px',
                display: 'flex',
                justifyContent: 'center',
                width: '100%'
              }}
            >
              <div style={{ width: '100%', height: '100%' }}>
                {renderGroupManageDiscussionContent()}
              </div>
            </div>
          </Box>
        </>
      )}

      <SnackbarNotification
        open={openSnackbar}
        setOpen={setOpenSnackbar}
        code={noti?.code}
        message={noti?.message}
      />
    </Box>
  );
};

export default GroupEdit;
