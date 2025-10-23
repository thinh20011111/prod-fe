import * as React from 'react';
import _ from 'lodash';

import DialogEdit from './DialogEdit';

export default function FolderList(props) {
  const {
    userInfo,
    lifeEvents,
    aboutUser,
    setAboutUser,
    friend,
    relationshipCategories,
    familyCategories,
    locationOptions
  } = props;
  const listInfoOverview = [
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
    // {
    //   key: 'Địa chỉ',
    //   icon: 'fas fa-house-user fa-xl',
    //   index: 'address',
    //   isRenderButton: 'address',
    //   type: 'location',
    //   text: userInfo?.address ? (
    //     <span>
    //       Sống tại&nbsp;
    //       <span style={{ fontWeight: 600 }}>{userInfo?.address}</span>
    //     </span>
    //   ) : (
    //     'Chưa có thông tin'
    //   )
    // }
  ];
  return (
    <DialogEdit
      lifeEvents={lifeEvents}
      aboutUser={aboutUser}
      setAboutUser={setAboutUser}
      text={'Thông tin liên hệ'}
      listInfo={listInfoOverview}
      friend={friend}
      relationshipCategories={relationshipCategories}
      familyCategories={familyCategories}
      locationOptions={locationOptions}
    />
  );
}
