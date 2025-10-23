import * as React from 'react';
import _ from 'lodash';
import DialogEdit from './DialogEdit';
import NameSocial from 'src/components/ProfileCardImage/NameSocial';

interface Props {
  userInfo?: any;
  relationshipInfo?: any;
  lifeEvents?: any;
  aboutUser?: any;
  setAboutUser?: React.Dispatch<React.SetStateAction<any>>;
  friend?: any;
  setFriend?: React.Dispatch<React.SetStateAction<any>>;
  relationshipCategories?: any;
  setRelationshipCategories?: React.Dispatch<React.SetStateAction<any>>;
  familyCategories?: any;
  setFamilyCategories?: React.Dispatch<React.SetStateAction<any>>;
  locationOptions?: any;
  setLocationOptions?: React.Dispatch<React.SetStateAction<any>>;
}

export default function FolderList(props: Props) {
  const {
    userInfo,
    relationshipInfo,
    lifeEvents,
    aboutUser,
    setAboutUser,
    friend,
    setFriend,
    relationshipCategories,
    setRelationshipCategories,
    familyCategories,
    setFamilyCategories,
    locationOptions,
    setLocationOptions
  } = props;

  const listInfoOverview = [
    {
      key: 'Tỉnh/Thành phố hiện tại',
      icon: 'fas fa-house-user fa-xl',
      index: 'place_live_id',
      isRenderButton: 'place_live',
      type: 'location',
      text: userInfo?.place_live?.title ? (
        <span>
          Sống tại&nbsp;
          <NameSocial
            isPopup
            name={userInfo?.place_live?.title}
            object={userInfo?.place_live}
          />
        </span>
      ) : (
        'Chưa có thông tin'
      )
    },
    {
      key: 'Quê quán',
      icon: 'fas fa-map-marker fa-xl',
      index: 'hometown_id',
      isRenderButton: 'hometown',
      type: 'location',
      text: userInfo?.hometown?.title ? (
        <span>
          Đến từ&nbsp;
          <NameSocial
            isPopup
            name={userInfo?.hometown?.title}
            object={userInfo?.hometown}
          />
        </span>
      ) : (
        'Chưa có thông tin'
      )
    },
    {
      key: 'Mối quan hệ',
      icon: 'fas fa-heart fa-xl',
      index: 'relationship',
      isRenderButton: 'isRelationship',
      type: 'relative',
      text: relationshipInfo?.relationship_category?.name ? (
        relationshipInfo?.relationship_category?.name === 'Single' ? (
          <span style={{ fontWeight: 600 }}>Độc thân</span>
        ) : (
          <span>
            <span style={{ fontWeight: 600 }}>
              {relationshipInfo?.relationship_category?.name}
            </span>{' '}
            &nbsp;cùng với&nbsp;
            <NameSocial
              isPopup
              name={
                relationshipInfo?.partner?.display_name
                  ? relationshipInfo?.partner?.display_name
                  : relationshipInfo?.partner?.username
              }
              object={relationshipInfo?.partner}
            />
          </span>
        )
      ) : (
        'Chưa có thông tin'
      )
    },
    {
      key: 'Số điện thoại',
      icon: 'fas fa-phone fa-xl',
      index: 'phone_number',
      isRenderButton: 'isPhoneNumber',
      type: 'textField',
      text: userInfo?.phone_number
        ? userInfo?.phone_number
        : 'Chưa có thông tin'
    },
    {
      key: 'Biệt danh',
      icon: 'fa-solid fa-file-signature fa-xl',
      index: 'other_name',
      isRenderButton: 'isOtherName',
      type: 'textField',
      text: userInfo?.other_name ? userInfo?.other_name : 'Chưa có thông tin'
    }
  ];
  return (
    <DialogEdit
      lifeEvents={lifeEvents}
      aboutUser={aboutUser}
      setAboutUser={setAboutUser}
      text="Tổng quan"
      listInfo={listInfoOverview}
      friend={friend}
      relationshipCategories={relationshipCategories}
      familyCategories={familyCategories}
      locationOptions={locationOptions}
    />
  );
}
