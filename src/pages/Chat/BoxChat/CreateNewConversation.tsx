import React from 'react';
import _ from 'lodash';
import {
  Chip,
  Theme,
  Typography,
  TextField,
  ListItem,
  ListItemButton,
  Box
} from '@mui/material';
import { makeStyles, styled } from '@mui/styles';
import { useTheme } from '@mui/material/styles';
import { useDispatch, useSelector } from 'react-redux';
import { useHistory, useLocation } from 'react-router-dom';
import { useDropzone } from 'react-dropzone';
import { useFormik } from 'formik';

import { urlRocketChat } from 'src/util/config';
import { collapseString } from 'src/common/string';
import {
  sendMessageApi,
  createDirectMessage,
  sendMessageUploadFile,
  createGroupChat
} from 'src/apis/socialChat.apis';
import { searchUserGlobal } from 'src/apis/socialSearch.api';

import {
  closeBoxCreate,
  selectedUserBoxChat
} from 'src/store/action/socialChatAction';

import ThumbListFile from 'src/pages/Chat/BoxChat/ThumbListFile';
import AvatarSocial from 'src/components/ProfileCardImage/AvatarSocial';
import IconButtonOptions from 'src/components/Button/IconButtonOption';
import Footer from 'src/pages/Chat/BoxChat/Footer';
import { boxShadow, buttonColor } from 'src/constants/styles';

const useStyles = makeStyles((theme: Theme) => ({
  root: {
    // width: '338px',
    // height: '445px',
    width: '100%',
    height: '100%',
    marginLeft: 5,
    display: 'flex',
    flexDirection: 'column',
    borderRadius: '8px 8px 0 0',
    justifyContent: 'space-between',
    position: 'relative'
  },
  rootHeader: {
    width: '100%',
    height: 'auto',
    boxShadow: '0px 2px #d8d8df',
    display: 'flex',
    alignItems: 'center',
    flexDirection: 'column'
  },
  headerTitle: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    width: '100%',
    height: '48px'
  },
  headerSearch: {
    display: 'flex',
    width: '100%',
    height: 'auto'
  },
  inputSearch: {
    maxWidth: 'calc(100% - 60px)',
    width: '100%'
  },
  responseSearch: {
    width: '338px',
    height: '445px',
    position: 'absolute',
    top: '44px',
    overflowY: 'auto',
    '&::-webkit-scrollbar': {
      width: '10px'
    },
    '&::-webkit-scrollbar-track': {
      background: theme.palette.mode === 'light' ? '#e5e5e5' : '#2c2c2c'
    },
    '&::-webkit-scrollbar-thumb': {
      background: theme.palette.mode === 'light' ? '#bdbdbd' : '#6b6b6b',
      borderRadius: '100px'
    },
    display: 'flex',
    flexDirection: 'column'
  },
  chip: {
    margin: theme.spacing(0.5, 0.25),
    backgroundColor: '#e7f3ff',
    color: buttonColor.backgroundColor,
    fontWeight: '700',
    fontSize: '14px'
  },
  rootFooter: {
    width: '100%',
    // height: '60px',
    maxHeight: '164px',
    display: 'flex',
    flexDirection: 'column',
    paddingLeft: '5px',
    paddingRight: '5px',
    paddingBottom: 0,
    boxShadow: 'rgba(0, 0, 0, 0.35) 0px 5px 15px',
    bottom: 0
  }
}));
const BootstrapTextField = styled(TextField)(({ theme }) => ({
  // '& .MuiInputBase-root': { display: 'inline-block' },
  '& .MuiInput-root': {
    display: 'flex'
  }
}));
function CreateNewConversation() {
  const classes = useStyles();
  const dispatch = useDispatch();
  const history = useHistory();
  const theme = useTheme();
  const [key, setKey] = React.useState('');
  const [listConversation, setListConversation] = React.useState<any>([]);
  const [listConversationSelected, setListConversationSelected] =
    React.useState<any>([]);
  const [gifSelected, setGifSelected] = React.useState<any>(null);
  const [stickySelected, setStickySelected] = React.useState<any>(null);
  const [currentUserSelect, setCurrentUserSelect] = React.useState(0);
  const [isShowResponseSearch, setIsShowResponseSearch] =
    React.useState<boolean>(false);
  const initialConversation = useSelector(
    (state: any) => state.socialChatReducer.initialConversationBoxChatCreate
  );
  const inputRef: any = React.useRef();
  const meInfo = useSelector((state: any) => state?.meReducer?.info) || {};
  React.useEffect(() => {
    if (gifSelected) {
      handleSendMessageApi(gifSelected);
      setGifSelected(null);
    } else if (stickySelected) {
      handleSendMessageApi(stickySelected.url);
      setStickySelected(null);
    }
  }, [JSON.stringify(gifSelected), JSON.stringify(stickySelected)]);

  React.useEffect(() => {
    if (Object.keys(initialConversation).length !== 0) {
      setListConversationSelected([
        ...listConversationSelected,
        initialConversation
      ]);
    }
  }, [JSON.stringify(initialConversation)]);

  React.useEffect(() => {
    if (listConversation.length > 0) setIsShowResponseSearch(true);
    else setIsShowResponseSearch(false);
  }, [JSON.stringify(listConversation)]);

  const handleCloseBox = () => {
    dispatch(closeBoxCreate());
  };

  const debounceSearchChat = React.useCallback(
    _.debounce(async function (q) {
      let params = {
        type: 'accounts',
        q,
        offset: 1,
        limits: 20
      };
      let response = await searchUserGlobal(params);
      if (response.status === 200) {
        let listConversationsSearch = _.cloneDeep(response.data?.accounts).map(
          el => {
            el.fname = el.display_name;
            el.userName = el.acct;
            el.userId = el.id;
            return el;
          }
        );
        setListConversation(listConversationsSearch);
      }
    }, 200),
    []
  );

  const handleSearch = keyword => {
    debounceSearchChat(keyword);
  };

  const handleSelectConversation = item => {
    setListConversation([]);

    setKey('');
    if (!listConversationSelected.map(el => el.id).includes(item.id)) {
      setListConversationSelected([...listConversationSelected, item]);
    }
    setCurrentUserSelect(0);
    setIsShowResponseSearch(false);
  };
  console.log('check list', listConversation); // check thêm

  React.useEffect(() => {
    setListConversation([]);
  }, [listConversationSelected.length]);

  const handleRemoveConversation = item => {
    setListConversationSelected(pre => {
      const newState = pre.filter(el => el.id !== item.id);
      return newState;
    });
  };

  const renderChips = () => {
    return (
      <div style={{ width: 'fit-content', display: 'flex' }}>
        {listConversationSelected.map(item => (
          <Chip
            key={item?._id}
            sx={{
              height: '28px !important',
              maxWidth: '230px',
              backgroundColor: 'background.custom',
              color: buttonColor.backgroundColor,
              fontWeight: '500',
              fontSize: '14px',
              borderRadius: '6px',
              margin: '4px 4px 4px 0px'
            }}
            tabIndex={-1}
            label={collapseString(item.fname, 30)}
            className={classes.chip}
            onDelete={() => handleRemoveConversation(item)}
            deleteIcon={
              <i style={{ fontSize: '14px' }} className="fa-solid fa-xmark"></i>
            }
          />
        ))}
      </div>
    );
  };

  const formik = useFormik({
    initialValues: {
      files: []
    },
    onSubmit: values => {
      if (values.files.length > 0) {
        values.files.map((el: any) => {
          handleUploadFileApi(el);
        });
      }
      formik.resetForm();
    }
  });

  const handleSendMessage = async contentMessage => {
    if (contentMessage) {
      handleSendMessageApi(contentMessage);
    }
    formik.submitForm();
  };
  function removeSpecialCharactersFromArray(inputArray) {
    const regex = /\s*[\uD800-\uDBFF][\uDC00-\uDFFF]\s*/g;
    return inputArray.replace(regex, '');
  }
  const handleCreateGroupChat = async () => {
    try {
      const roomName = listConversationSelected
        .map(
          el =>
            removeSpecialCharactersFromArray(el.fname).split(' ')[
              removeSpecialCharactersFromArray(el.fname).split(' ').length - 1
            ]
        )
        .join(', ');
      const listMember = listConversationSelected
        .filter(el => el.id !== meInfo.id)
        .map(el => el.username);
      const response = await createGroupChat(roomName, listMember);

      if (response.status === 200) {
        return response.data.group;
      }
    } catch (error) {
      console.log('[createGroupChat]', error);
    }
  };
  // const [getRoomId, setGetRoomId] = React.useState<string>('');
  const handleSendMessageApi = async message => {
    try {
      if (listConversationSelected.length < 1) {
        return;
      } else if (
        listConversationSelected.length === 1 ||
        (listConversationSelected.length == 2 &&
          listConversationSelected.find(el => el.id == meInfo.id))
      ) {
        const _response = await createDirectMessage(
          listConversationSelected[0]?.username
        );
        if (_response.status === 200) {
          const roomId = JSON.parse(_response.data.message).result.rid;
          const response = await sendMessageApi(message, roomId);
          if (response.status === 200) {
            history.push(`/messages/${roomId}`);
          }
        }
      } else {
        const room = await handleCreateGroupChat();
        if (room) {
          const _response = await sendMessageApi(message, room._id);
          if (_response.status === 200) {
            history.push(`/messages/${room._id}`);
          }
        }
      }
    } catch (error) {
      console.log('error sendMessage', error);
    }
  };

  const handleSendQuicklyIcon = async (time: any) => {
    if (listConversationSelected.length < 1) {
      return;
    } else if (listConversationSelected.length === 1) {
      const _response = await createDirectMessage(
        listConversationSelected[0]?.username
      );
      if (_response.status === 200) {
        const roomId = JSON.parse(_response.data.message).result.rid;
        let response = await sendMessageApi(
          time === 0
            ? `:like_small: `
            : time > 0 && time < 3
            ? `:like_big: `
            : `:like_largest: `,
          roomId
        );
        if (response.status === 200) {
          history.push(`/messages/${roomId}`);
        }
      }
    } else {
      const room = await handleCreateGroupChat();
      if (room) {
        let response = await sendMessageApi(
          time === 0
            ? `:like_small: `
            : time > 0 && time < 3
            ? `:like_big: `
            : `:like_largest: `,
          room._id
        );
        if (response.status === 200) {
          history.push(`/messages/${room._id}`);
        }
      }
    }
  };

  const handleUploadFileApi = async file => {
    try {
      const room = await handleCreateGroupChat();

      if (room) {
        const response = await sendMessageUploadFile('', file, room._id);

        if (response.status === 200) {
          // dispatch(
          //   selectedUserBoxChat({
          //     fname: room.fname,
          //     avatar_media: {
          //       show_url: `${urlRocketChat}/avatar/${room.name}}`
          //     },
          //     rid: room._id,
          //     _id: room._id,
          //     type: 'group'
          //   })
          // );
          handleCloseBox();
        }
      }
    } catch (error) {}
  };

  const { getRootProps, getInputProps, open } = useDropzone({
    // accept: '*',
    maxFiles: 5,
    noClick: true,
    onDrop: (acceptedFiles: any) => {
      setGifSelected(null);
      setStickySelected(null);
      let fileSelected: any = acceptedFiles.map(file =>
        Object.assign(file, {
          preview: URL.createObjectURL(file)
        })
      );
      let preFiles = formik.values.files;
      formik.setFieldValue('files', [...preFiles, ...fileSelected]);
    }
  });

  const handleRemoveFile = (file: any) => {
    const newFiles: any = formik.values.files;
    newFiles.splice(newFiles.indexOf(file), 1);
    formik.setFieldValue('files', newFiles);
  };
  const handleOnKeyDown = event => {
    if (event.keyCode === 13 || event.keyCode === 38 || event.keyCode === 40) {
      event.preventDefault();
    }
    if (event.keyCode === 13) {
      //enter

      handleSelectConversation(listConversation[currentUserSelect]);
    } else if (event.keyCode === 38) {
      setCurrentUserSelect(prev =>
        prev === 0 ? listConversation.length - 1 : prev - 1
      );
    } else if (event.keyCode === 40) {
      setCurrentUserSelect(prev =>
        prev === listConversation.length - 1 ? 0 : prev + 1
      );
    }
  };
  return (
    <Box
      className={classes.root}
      sx={{ backgroundColor: 'background.primary', ...boxShadow }}
    >
      <div className={classes.rootHeader}>
        <div className={classes.headerTitle}>
          <Typography
            style={{
              fontWeight: '600',
              fontSize: '14px',
              marginLeft: '10px'
            }}
          >
            Tin nhắn mới
          </Typography>
          <IconButtonOptions
            icon={
              <i
                className="fa-solid fa-xmark"
                style={{
                  color: '#909395',
                  fontSize: 13
                }}
              ></i>
            }
            style={{
              width: '30px',
              height: '30px',
              borderRadius: '15px',
              alignItems: 'center',
              backgroundColor: 'button.secondary.background',
              // '&:hover': {
              //   backgroundColor: '#e4e6eb !important'
              // },
              right: '8px',
              margin: 0,
              justifyContent: 'center'
            }}
            action={() => history.push('/messages')}
          ></IconButtonOptions>
        </div>
        <div className={classes.headerSearch}>
          <div style={{ display: 'flex' }}>
            <Typography
              style={{
                fontWeight: '500',
                fontSize: '15px',
                marginLeft: '10px',
                width: '60px',
                display: 'flex',
                padding:
                  listConversationSelected?.length > 0
                    ? '10px 0px 0px 4px'
                    : '5px 0px 0px 0px'
              }}
            >
              Đến :
            </Typography>
          </div>
          <Box
            style={{
              width: '100%',
              position: 'relative'
            }}
          >
            <BootstrapTextField
              variant="standard"
              multiline
              InputProps={{
                startAdornment: renderChips(),
                disableUnderline: true
              }}
              onChange={e => {
                setKey(e.target.value);
                handleSearch(e.target.value);
              }}
              onKeyDown={(event: any) => {
                handleOnKeyDown(event);
              }}
              // onFocus={() => setIsShowResponseSearch(true)}
              value={key}
              className={classes.inputSearch}
            />
            {isShowResponseSearch && (
              <Box className={classes.responseSearch} sx={{ ...boxShadow }}>
                {listConversation.map((el: any, index) => {
                  return (
                    <ListItem
                      key={index}
                      sx={{ height: '52px', width: '100%', padding: '0' }}
                    >
                      <ListItemButton
                        sx={{
                          display: 'flex',
                          alignItems: 'center',
                          width: '100%',
                          height: '100%',
                          padding: '8px',
                          backgroundColor:
                            index === currentUserSelect
                              ? 'background.secondary'
                              : null
                        }}
                        onClick={() => handleSelectConversation(el)}
                      >
                        <AvatarSocial
                          style={{
                            width: '36px',
                            height: '36px',
                            marginTop: 0
                          }}
                          avatarObj={el.avatar_media}
                        />
                        <Typography
                          style={{
                            fontSize: '16px',
                            fontWeight: '500',
                            marginLeft: '-10px'
                          }}
                        >
                          {el.fname}
                        </Typography>
                      </ListItemButton>
                    </ListItem>
                  );
                })}
              </Box>
            )}
          </Box>
        </div>
      </div>

      <Box>
        {formik.values.files.length > 0 && (
          <ThumbListFile
            files={formik.values.files}
            handleRemoveFile={file => handleRemoveFile(file)}
          />
        )}

        {listConversationSelected.length > 0 ? (
          <div className={classes.rootFooter}>
            <Footer
              handleSendMessage={handleSendMessage}
              formik={formik}
              getRootProps={getRootProps}
              getInputProps={getInputProps}
              open={open}
              setGifSelected={setGifSelected}
              setStickySelected={setStickySelected}
              gifSelected={gifSelected}
              stickySelected={stickySelected}
              inputRef={inputRef}
              handleQuickSendIcon={handleSendQuicklyIcon}
            />
          </div>
        ) : null}
      </Box>
    </Box>
  );
}

export default CreateNewConversation;
