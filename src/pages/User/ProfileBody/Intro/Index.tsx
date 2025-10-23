import {
  Avatar,
  Box,
  CardMedia,
  Chip,
  Divider,
  Link,
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
  Skeleton,
  Theme,
  Typography
} from '@mui/material';
import { createStyles, makeStyles } from '@mui/styles';
import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { getListMediaCollection } from 'src/apis/socialUser';
import { formatDateTimeToStringDateTime } from 'src/common/string';
import ButtonInherit from 'src/components/Button/ButtonInherit';
import CarouselV2 from 'src/components/Carousel/CarouselV2';
import DialogCreateCollectionNoticeable from 'src/components/Dialog/DialogCreateCollectionNoticeable';
import DialogLayoutProfile from 'src/components/Dialog/DialogEditProfile/DialogLayoutProfile';
import DialogUpdateDescription from 'src/components/Dialog/DialogUpdateDescription';
import DialogUserHobby from 'src/components/Dialog/DialogUserHobby';
import DialogViewStory from 'src/components/Dialog/DialogViewStory';
import { boxShadow, buttonColor } from 'src/constants/styles';
import parse from 'html-react-parser';
import NameSocial from 'src/components/ProfileCardImage/NameSocial';
const useStyles = makeStyles(
  (theme: Theme) =>
    createStyles({
      cardRoot: {
        margin: '20px 0px 15px 0px',
        borderRadius: '10px !important',
        padding: '10px',
        ...boxShadow,
        border: '0px !important',
        width: '100%',
        boxSizing: 'border-box'
      },
      listRoot: {
        width: '100%',
        paddingTop: '16px !important',
        paddingBottom: '10px !important'
      },
      typography: {
        margin: 10,
        marginBottom: 0,
        fontWeight: 'bold'
      },
      wrapText: {
        wordBreak: 'break-word',
        fontSize: '15px !important'
      },
      item: {
        '&:hover': {
          cursor: 'pointer',
          opacity: 0.8,
          transform: 'scale(1.03)'
        },
        borderRadius: '10px',
        transition: '0.2s ease-in'
      },
      listIntro: {
        paddingBottom: '0 !important',
        paddingTop: '12px !important',
        paddingLeft: '2px !important',
        '&:nth-child(1)': {
          paddingTop: '0 !important'
        }
      },
      textInfo: {
        // color: '#050505 !important',
        fontWeight: 600
      },
      lineClamp: {
        display: '-webkit-box',
        WebkitLineClamp: '1',
        WebkitBoxOrient: 'vertical',
        overflow: 'hidden',
        textOverflow: 'ellipsis'
      }
    }),
  { index: 1 }
);

interface Props {
  aboutUser?: any;
  setAboutUser?: React.Dispatch<React.SetStateAction<any>> | any;
  countFollow?: any;
  mediaData?: any;
  listCollection?: any;
  setListCollection?: React.Dispatch<React.SetStateAction<any>>;
  listMedia?: any;
  setListMedia?: React.Dispatch<React.SetStateAction<any>> | any;
  infoCollection?: any;
  setInfoCollection?: React.Dispatch<React.SetStateAction<any>> | any;
  userReducer?: any;
  lifeEvents?: any;
  isLoadingUser?: boolean;
  isLoadingCollection?: boolean;
}

function Index(props: Props) {
  const classes = useStyles();
  const {
    aboutUser,
    setAboutUser,
    countFollow,
    mediaData,
    listCollection,
    setListCollection,
    listMedia,
    setListMedia,
    infoCollection,
    setInfoCollection,
    userReducer,
    lifeEvents,
    isLoadingUser,
    isLoadingCollection
  } = props;

  const [isError, setIsError] = React.useState(false);
  const userInfo = useSelector((state: any) => state.userReducer.infor) || {};
  const [description, setDescription] = React.useState<any>();
  const [updateDescription, setUpdateDescription] = React.useState(false);
  const [openDialogLayout, setOpenDialogLayout] = React.useState(false);
  const [hobbySelected, setHobbySelected] = React.useState<any>([]);
  const [openHobby, setOpenHobby] = React.useState(false);
  const [openViewStory, setOpenViewStory] = React.useState(false);
  const [dataUpdate, setDataUpdate] = React.useState<any>({});
  const [visibility, setVisibility] = React.useState<any>([]);
  const [listWork, setListWork] = React.useState<any>([]);
  const [listEducation, setListEducation] = React.useState<any>([]);
  const [listSocial, setListSocial] = React.useState<any>([]);
  const [listWeblink, setListWebLink] = React.useState<any>([]);
  const buttonSocial = useSelector(
    (state: any) => state.userReducer.listSocial
  );
  const meInfo = useSelector((state: any) => state?.meReducer?.info) || {};
  const dispatch = useDispatch();
  const [
    openDialogCreateCollectionNoticeable,
    setOpenDialogCreateCollectionNoticeable
  ] = React.useState<any>(null);

  const filterWorkAndEducation = () => {
    let arrayWork: any = [];
    let arrayEducation: any = [];
    lifeEvents?.map((el: any) =>
      !el?.life_event?.school_type
        ? arrayWork.push({
            key: 'work',
            icon: 'fas fa-briefcase',
            text: el?.life_event?.name ? (
              <span>
                {el?.life_event?.name}
                {el?.life_event?.place || el?.life_event?.page ? (
                  <span>
                    <span> tại </span>
                    {el?.life_event?.place?.page_relationship?.block_page ||
                    el?.life_event?.page?.page_relationship?.block_page ? (
                      <Typography component={'span'}>
                        {el?.life_event?.place?.title ??
                          el?.life_event?.page?.title}
                      </Typography>
                    ) : (
                      <NameSocial
                        isPopup
                        name={
                          el?.life_event?.place?.title ??
                          el?.life_event?.page?.title
                        }
                        object={el?.life_event?.place ?? el?.life_event?.page}
                      />
                    )}
                  </span>
                ) : null}
              </span>
            ) : (
              <span>
                {el?.life_event?.position ? (
                  <span>{el?.life_event?.position} tại </span>
                ) : (
                  <span>Làm việc tại </span>
                )}
                <span>
                  {el?.life_event?.page ? (
                    el?.life_event?.page?.page_relationship?.block_page ? (
                      <Typography component={'span'}>
                        {el?.life_event?.place?.title ??
                          el?.life_event?.page?.title}
                      </Typography>
                    ) : (
                      <NameSocial
                        isPopup
                        name={
                          el?.life_event?.place?.title ??
                          el?.life_event?.page?.title
                        }
                        object={el?.life_event?.place ?? el?.life_event?.page}
                      />
                    )
                  ) : (
                    <Typography component={'span'}>
                      {el?.life_event?.company
                        ? el?.life_event?.company && el?.life_event?.city
                          ? `${el?.life_event?.company} tại ${el?.life_event?.city}`
                          : el?.life_event?.company
                        : el?.life_event?.name}
                    </Typography>
                  )}
                </span>
              </span>
            ),
            show:
              el?.life_event?.visibility === 'public' ||
              el?.life_event?.visibility === 'friend'
                ? 'show'
                : 'hide'
          })
        : el?.life_event?.school_type
        ? arrayEducation.push({
            key: 'education',
            icon: 'fas fa-graduation-cap',
            text: el?.life_event?.name ? (
              <span>
                {el?.life_event?.name}
                {el?.life_event?.place || el?.life_event?.page ? (
                  <span>
                    <span> tại </span>
                    {el?.life_event?.place?.page_relationship?.block_page ? (
                      <Typography component={'span'}>
                        {el?.life_event?.place?.title ??
                          el?.life_event?.page?.title}
                      </Typography>
                    ) : (
                      <NameSocial
                        isPopup
                        name={
                          el?.life_event?.place?.title ??
                          el?.life_event?.page?.title
                        }
                        object={el?.life_event?.place ?? el?.life_event?.page}
                      />
                    )}
                  </span>
                ) : null}
              </span>
            ) : el?.life_event?.company ? (
              <span>
                <span>
                  {el?.life_event?.school_type === 'UNIVERSITY'
                    ? el?.life_event?.currently
                      ? 'Từng học '
                      : 'Học '
                    : el?.life_event?.currently
                    ? 'Đã học '
                    : 'Học '}
                </span>
                {el?.life_event?.place || el?.life_event?.page ? (
                  <span>
                    <span> tại </span>
                    <NameSocial
                      isPopup
                      name={
                        el?.life_event?.place?.title ??
                        el?.life_event?.page?.title
                      }
                      object={el?.life_event?.place ?? el?.life_event?.page}
                    />
                  </span>
                ) : (
                  <span>
                    tại{' '}
                    {el?.life_event?.company
                      ? el?.life_event?.company
                      : el?.life_event?.name}
                  </span>
                )}
              </span>
            ) : (
              el?.life_event?.life_event_category.name
            ),
            show:
              el?.life_event.visibility === 'public' ||
              el?.life_event.visibility === 'friend'
                ? 'show'
                : 'hide'
          })
        : null
    );
    setListWork(arrayWork);
    setListEducation(arrayEducation);
  };

  React.useEffect(() => {
    if (aboutUser && Object.keys(aboutUser).length) {
      setHobbySelected(aboutUser?.hobbies);
      setDataUpdate({
        place_live: aboutUser?.general_information?.place_live,
        hometown: aboutUser?.general_information?.hometown,
        address: aboutUser?.general_information?.address,
        gender: aboutUser?.general_information?.gender,
        birth_date: aboutUser?.general_information?.birth_date,
        birth_month: aboutUser?.general_information?.birth_month,
        birth_year: aboutUser?.general_information?.birth_year,
        other_name: aboutUser?.general_information?.other_name,
        phone_number: aboutUser?.general_information?.phone_number,
        relationship: aboutUser?.account_relationship
      });
      setVisibility(aboutUser?.general_information?.account_display_fields);
      setDescription(aboutUser.general_information?.description);
    }
  }, [JSON.stringify(aboutUser)]);

  React.useEffect(() => {
    filterWorkAndEducation();
    setListWebLink(
      aboutUser?.general_information?.account_web_link?.map(item => ({
        key: 'account_web_link',
        icon: 'fas fa-globe-asia',
        link_social: item.url,
        text:
          item.url.length > 30 ? `${item.url.substring(0, 30)}...` : item.url,
        show:
          aboutUser?.general_information?.account_web_link?.length &&
          aboutUser.general_information?.account_display_fields?.find(
            item => item.field === 'account_web_link'
          )?.visibility !== 'private'
            ? 'show'
            : 'hide'
      }))
    );
    setListSocial(
      aboutUser?.general_information?.account_social?.map(item => ({
        key: 'account_social',
        icon: buttonSocial?.find(el => el.id === item.social_category_id)?.icon,
        text: item.text,
        typeIcon: 'image',
        social_id: item.social_category_id,
        link_social:
          item.social_category_id === 5
            ? `https://www.tiktok.com/@${item.text}`
            : item.social_category_id === 4
            ? `https://www.youtube.com/${item.text}`
            : item.social_category_id === 1
            ? `https://www.instagram.com/${item.text}`
            : `https://twitter.com/${item.text}`,
        show:
          aboutUser?.general_information?.account_social?.length &&
          aboutUser.general_information?.account_display_fields?.find(
            item => item.field === 'account_social'
          )?.visibility !== 'private'
            ? 'show'
            : 'hide'
      }))
    );
  }, [lifeEvents, JSON.stringify(aboutUser)]);

  const handleCloseViewStory = () => {
    setInfoCollection({
      idCollection: '',
      title: 'Collection'
    });
    setOpenViewStory(false);
  };

  const fetchMediaCollection = async (userId, collectionId, max_id = null) => {
    let params = {
      max_id: max_id
    };
    let response = await getListMediaCollection(userId, collectionId, params);

    if (response.status === 200) {
      if (response.data?.length) {
        setListMedia(response.data);
      }
    }
  };

  let listProfileUser = [
    ...(listWork ?? []),
    ...(listEducation ?? []),
    {
      key: 'live',
      icon: 'fa-solid fa-house-chimney',
      text: aboutUser?.general_information?.place_live ? (
        <span>
          Sống tại&nbsp;
          <NameSocial
            isPopup
            name={aboutUser?.general_information?.place_live?.title}
            object={aboutUser?.general_information?.place_live}
            hideMessageButton
          />
        </span>
      ) : (
        'Chưa có thông tin'
      ),
      show:
        aboutUser?.general_information?.place_live &&
        aboutUser.general_information?.account_display_fields?.find(
          item => item.field === 'place_live_id'
        )?.visibility !== 'private'
          ? 'show'
          : 'hide'
    },
    {
      key: 'location',
      icon: 'fa-solid fa-location-dot',
      text: aboutUser?.general_information?.hometown ? (
        <span>
          Đến từ&nbsp;
          <NameSocial
            isPopup
            name={aboutUser?.general_information?.hometown?.title}
            object={aboutUser?.general_information?.hometown}
            hideMessageButton
          />
        </span>
      ) : (
        'Chưa có thông tin'
      ),
      show:
        aboutUser?.general_information?.hometown &&
        aboutUser.general_information?.account_display_fields?.find(
          item => item.field === 'hometown_id'
        )?.visibility !== 'private'
          ? 'show'
          : 'hide'
    },
    {
      key: 'relationship',
      icon: 'fa-solid fa-heart',
      text: aboutUser?.account_relationship?.relationship_category?.name ? (
        aboutUser?.account_relationship?.relationship_category?.name ===
        'Độc thân' ? (
          <span className={classes.textInfo}>Độc thân</span>
        ) : (
          <span>
            <span>
              {aboutUser?.account_relationship?.relationship_category?.name}
            </span>{' '}
            {((aboutUser?.account_relationship?.status === 'pending' ||
              aboutUser?.account_relationship?.status === 'rejected') &&
              meInfo?.id !== userInfo?.id) ||
            (aboutUser?.account_relationship?.status === 'rejected' &&
              meInfo?.id === userInfo?.id) ? null : aboutUser
                ?.account_relationship?.partner?.id !== userInfo?.id ? (
              <span>
                cùng với&nbsp;{' '}
                {aboutUser?.account_relationship?.partner?.relationships
                  ?.blocking ||
                aboutUser?.account_relationship?.partner?.relationships
                  ?.blocked_by ? (
                  <Typography component={'span'}>
                    {aboutUser?.account_relationship?.partner?.display_name}
                  </Typography>
                ) : (
                  <NameSocial
                    isPopup
                    name={
                      aboutUser?.account_relationship?.partner?.display_name
                    }
                    object={aboutUser?.account_relationship?.partner}
                  />
                )}
              </span>
            ) : null}
            {aboutUser?.account_relationship?.status === 'pending' &&
            meInfo?.id === userInfo?.id ? (
              <span> (Đang chờ)</span>
            ) : (
              ''
            )}
          </span>
        )
      ) : (
        'Chưa có thông tin'
      ),
      show:
        aboutUser?.account_relationship?.relationship_category?.name &&
        aboutUser?.account_relationship?.visibility !== 'private'
          ? 'show'
          : 'hide'
    },
    ...(listWeblink ?? []),
    ...(listSocial ?? []),
    {
      key: 'follow',
      icon: 'fa-solid fa-wifi',
      text:
        countFollow > 0 ? (
          <span>
            Có&nbsp;
            <span className={classes.textInfo}>{countFollow} người</span> theo
            dõi
          </span>
        ) : (
          'Chưa có thông tin'
        ),
      styleIcon: {
        transform: 'rotate(43deg)',
        marginTop: '2px',
        marginLeft: '-5px'
      },
      show: countFollow ? 'show' : 'hide'
    },
    {
      key: 'account_web_link',
      data: aboutUser?.general_information?.account_web_link,
      show: aboutUser?.general_information?.account_web_link?.length
        ? 'show'
        : 'hide'
    },
    {
      key: 'account_social',
      data: aboutUser?.general_information?.account_social,
      show: aboutUser?.general_information?.account_social?.length
        ? 'show'
        : 'hide'
    },
    {
      key: 'time',
      icon: 'fa-solid fa-clock',
      text: (
        <span>
          Tham gia vào&nbsp;
          <span className={classes.textInfo}>
            {formatDateTimeToStringDateTime(userInfo?.created_at, false)}
          </span>
        </span>
      ),
      show: userInfo?.created_at ? 'show' : 'hide'
    }
  ];

  const renderItem = (el: any, index: any) => {
    return (
      <div key={index}>
        <div
          style={{
            position: 'relative',
            overflow: 'hidden',
            borderRadius: ' 10px'
          }}
        >
          <CardMedia
            component="img"
            height="250px"
            width="100%"
            src={
              el?.banner?.type === 'image'
                ? el?.banner?.url
                : el?.banner?.preview_url
            }
            alt=""
            className={classes.item}
            onClick={async () => {
              await fetchMediaCollection(userReducer?.infor?.id, el.id);
              setOpenViewStory(true);
              setInfoCollection({
                idCollection: el?.id,
                title: el?.title
              });
            }}
          />
          <Typography
            align="center"
            sx={{
              fontWeight: 600,
              color: '#fff',
              fontSize: 13,
              position: 'absolute',
              bottom: 7,
              left: 10
            }}
          >
            {el.media_count > 1 ? `+ ${el.media_count - 1}` : null}
          </Typography>
        </div>
        <Typography align="center" sx={{ fontWeight: 600, fontSize: 13 }}>
          {el.title}
        </Typography>
      </div>
    );
  };
  const trimText = (textDescription: string) => {
    let textHtml = parse(
      textDescription
        .split('\n')
        .map(
          word => `<pre><p style="
        white-space: pre-wrap;
        font-family:Segoe UI;
    ">${word}</p></pre>`
        )
        .join('')
    ); //pre giữ nguyên khoảng trắng sau khi parse(html hiểu)
    return textHtml;
  };
  return (
    <Box
      sx={{
        backgroundColor: 'background.primary',
        borderRadius: '10px',
        width: '100%'
      }}
    >
      <Box className={classes.cardRoot}>
        {isLoadingUser || isLoadingCollection ? (
          <Box>
            <Skeleton variant="text" sx={{ width: '100px', height: '35px' }} />
            {Array.from(new Array(3)).map((item: any, index: any) => {
              return (
                <Box
                  key={index}
                  sx={{
                    display: 'flex',
                    gap: '10px',
                    alignItems: 'center',
                    padding: '10px 0'
                  }}
                >
                  <Skeleton variant="circular" width={40} height={40} />
                  <Box>
                    <Skeleton
                      variant="text"
                      sx={{ width: '300px', height: '25px' }}
                    />
                    <Skeleton
                      variant="text"
                      sx={{ width: '210px', height: '25px' }}
                    />
                  </Box>
                </Box>
              );
            })}
          </Box>
        ) : (
          <>
            <Typography className={classes.typography} variant="h6">
              <b>Giới thiệu</b>
            </Typography>
            {aboutUser?.general_information?.description && (
              <div
                style={{
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  justifyContent: 'center',
                  width: '100%'
                }}
              >
                <Typography
                  style={{
                    width: '100%',
                    display: '-webkit-box',
                    WebkitLineClamp: '9',
                    WebkitBoxOrient: 'vertical',
                    overflow: 'hidden',
                    textAlign: 'center',
                    marginBottom: '10px'
                  }}
                >
                  {trimText(aboutUser?.general_information?.description)}
                </Typography>
              </div>
            )}
            {meInfo?.id === aboutUser?.id ? (
              <ButtonInherit
                action={() => {
                  setUpdateDescription(true);
                }}
                label={
                  aboutUser?.general_information?.description
                    ? 'Chỉnh sửa tiểu sử'
                    : 'Thêm tiểu sử'
                }
                style={{ width: '98%', marginRight: 0 }}
              />
            ) : (
              <Divider style={{ width: '100%' }} />
            )}
            <List className={classes.listRoot}>
              {listProfileUser?.map(
                (el: any, index) =>
                  el.show === 'show' &&
                  !el.data && (
                    <ListItem className={classes.listIntro} key={index}>
                      <ListItemIcon
                        style={{
                          minWidth: 34,
                          color: '#8C939D'
                        }}
                      >
                        {el.typeIcon === 'image' ? (
                          <img
                            src={el.icon}
                            alt="icon"
                            style={{
                              width: '24px',
                              height: '24px',
                              marginLeft: '-1px'
                            }}
                          />
                        ) : (
                          <i
                            style={{ ...el.styleIcon }}
                            className={`${el.icon} fa-lg`}
                          ></i>
                        )}
                      </ListItemIcon>

                      <ListItemText
                        primary={
                          el?.key === 'account_web_link' ||
                          (el?.key === 'account_social' &&
                            (el?.social_id === 5 ||
                              el?.social_id === 4 ||
                              el?.social_id === 1 ||
                              el?.social_id === 2)) ? (
                            <Typography
                              className={classes.lineClamp}
                              sx={{ fontSize: '14px' }}
                            >
                              <Link
                                href={el?.link_social || ''}
                                target="_blank"
                                underline="hover"
                                sx={{ color: buttonColor.backgroundColor }}
                              >
                                {el?.text}
                              </Link>
                            </Typography>
                          ) : (
                            <Typography className={classes.wrapText}>
                              {el?.text}
                            </Typography>
                          )
                        }
                      />
                    </ListItem>
                  )
              )}
            </List>
            {meInfo?.id === aboutUser?.id ? (
              <ButtonInherit
                action={() => {
                  setOpenDialogLayout(true);
                }}
                label={'Chỉnh sửa chi tiết'}
                style={{ width: '98%', marginBottom: '18px' }}
              />
            ) : null}
            {hobbySelected?.length > 0 ? (
              <div style={{ paddingTop: 10, paddingBottom: 10 }}>
                {hobbySelected?.map((el: any) => {
                  return el !== 'undefined' ? (
                    <Chip
                      key={el.id}
                      label={el?.text}
                      avatar={<Avatar src={el?.icon} />}
                      variant="outlined"
                      style={{
                        fontSize: 15,
                        // fontFamily: 'Segoe UI,Tahoma,Geneva,Verdana,sans-serif',
                        fontWeight: 400,
                        marginRight: 5,
                        marginTop: 10
                      }}
                    />
                  ) : null;
                })}
              </div>
            ) : null}
            {meInfo?.id === aboutUser?.id ? (
              <ButtonInherit
                action={() => {
                  setOpenHobby(true);
                }}
                label={
                  hobbySelected?.length > 0
                    ? 'Chỉnh sửa sở thích'
                    : 'Thêm sở thích'
                }
                style={{
                  width: '98%',
                  marginBottom: '18px'
                }}
              />
            ) : null}
            {listCollection?.length ? (
              <CarouselV2
                id="noticeable"
                component={renderItem}
                data={listCollection}
                elOfPage={3}
                styleRoot={{
                  height: '100%',
                  minHeight: '268px',
                  margin: '0px 0px',
                  boxShadow: 'none'
                }}
                styleWrapTitle={{
                  padding: '0px 0px'
                }}
                itemComponentStyle={{
                  height: 'auto',
                  minHeight: 'auto',
                  border: 'none',
                  boxShadow: 'none',
                  margin: '10px 12px 10px 0px'
                }}
                styleComponent={{
                  alignItems: 'center'
                }}
                styleCarouselDiv={{
                  height: '268px',
                  display: 'flex',
                  alignItems: 'center'
                }}
                styleButtonLeft={{
                  left: '-14px !important',
                  top: 'unset'
                }}
                styleButtonRight={{
                  right: '-8px !important',
                  top: 'unset'
                }}
              />
            ) : null}
            {meInfo?.id === aboutUser?.id ? (
              <ButtonInherit
                action={() => {
                  setOpenDialogCreateCollectionNoticeable(1);
                }}
                label={
                  listCollection?.length
                    ? 'Chỉnh sửa phần Đáng chú ý'
                    : 'Thêm nội dung Đáng chú ý'
                }
                style={{
                  width: '98%',
                  marginRight: 0,
                  margin: '0px 0px 10px 0px'
                }}
              />
            ) : null}
          </>
        )}
      </Box>
      {updateDescription && (
        <DialogUpdateDescription
          description={description}
          aboutUser={aboutUser}
          open={updateDescription}
          setAboutUser={setAboutUser}
          handleClose={() => {
            setUpdateDescription(false);
          }}
        />
      )}
      {openDialogLayout && (
        <DialogLayoutProfile
          open={openDialogLayout}
          setOpen={setOpenDialogLayout}
          handleClose={() => {
            setOpenDialogLayout(false);
          }}
          dataUpdate={dataUpdate}
          aboutUser={aboutUser}
          setDataUpdate={setDataUpdate}
          visibility={visibility}
          setVisibility={setVisibility}
          setAboutUser={setAboutUser}
          editType={'introduce'}
          type={'introduce'}
          hasAction={'yes'}
          title={'Chỉnh sửa chi tiết'}
          isError={isError}
          setIsError={setIsError}
          buttonSocial={buttonSocial}
          lifeEvents={lifeEvents}
          userInfo={userInfo}
        />
      )}
      {openHobby && (
        <DialogUserHobby
          open={openHobby}
          handleClose={() => {
            setOpenHobby(false);
          }}
          setAboutUser={setAboutUser}
          hobbySelected={hobbySelected}
          setHobbySelected={setHobbySelected}
        />
      )}
      {openDialogCreateCollectionNoticeable && (
        <DialogCreateCollectionNoticeable
          open={openDialogCreateCollectionNoticeable}
          setOpen={setOpenDialogCreateCollectionNoticeable}
          mediaData={mediaData}
          listCollection={listCollection}
          setListCollection={setListCollection}
          infoCollection={infoCollection}
          setInfoCollection={setInfoCollection}
          handleClose={() => {
            setOpenDialogCreateCollectionNoticeable(null);
          }}
        />
      )}
      {openViewStory && (
        <DialogViewStory
          open={openViewStory}
          setOpen={setOpenViewStory}
          handleClose={handleCloseViewStory}
          listMedia={listMedia}
          setListMedia={setListMedia}
          infoCollection={infoCollection}
          setInfoCollection={setInfoCollection}
          userReducer={userReducer}
        />
      )}
    </Box>
  );
}

export default Index;
