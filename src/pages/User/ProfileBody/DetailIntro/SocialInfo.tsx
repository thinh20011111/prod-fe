import * as React from 'react';
import { useSelector } from 'react-redux';
import DialogEdit from './DialogEdit';

export default function FolderList(props) {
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
  const buttonSocial = useSelector(
    (state: any) => state.userReducer.listSocial
  );

  const listInfoOverview = [
    {
      key: 'Trang web',
      icon: 'fas fa-globe-asia fa-xl',
      index: 'account_web_link',
      isRenderButton: 'isAccountWebLink',
      type: 'textField',
      text: userInfo?.account_web_link?.length
        ? userInfo?.account_web_link
        : 'Chưa có thông tin'
    },
    {
      key: 'Liên kết xã hội',
      icon: userInfo?.account_social?.length
        ? buttonSocial
        : 'fas fa-globe-asia fa-xl',
      index: 'account_social',
      isRenderButton: 'isAccountSocial',
      type: 'textField',
      text: userInfo?.account_social?.length
        ? userInfo?.account_social
        : 'Chưa có thông tin'
    }
  ];
  return (
    <DialogEdit
      lifeEvents={lifeEvents}
      aboutUser={aboutUser}
      setAboutUser={setAboutUser}
      text={'Các trang web và liên kết xã hội'}
      listInfo={listInfoOverview}
      buttonSocial={buttonSocial}
      friend={friend}
      relationshipCategories={relationshipCategories}
      familyCategories={familyCategories}
      locationOptions={locationOptions}
    />
  );
}
