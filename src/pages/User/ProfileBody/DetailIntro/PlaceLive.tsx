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
      key: 'Tỉnh/Thành phố hiện tại',
      icon: 'fas fa-house-user fa-xl',
      index: 'place_live_id',
      isRenderButton: 'place_live',
      type: 'location',
      text: userInfo?.place_live?.title ? (
        <span>
          Sống tại&nbsp;
          <span style={{ fontWeight: 600 }}>{userInfo?.place_live?.title}</span>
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
          <span style={{ fontWeight: 600 }}>{userInfo?.hometown?.title}</span>
        </span>
      ) : (
        'Chưa có thông tin'
      )
    }
  ];
  return (
    <DialogEdit
      lifeEvents={lifeEvents}
      aboutUser={aboutUser}
      setAboutUser={setAboutUser}
      text={'Nơi từng sống'}
      listInfo={listInfoOverview}
      friend={friend}
      relationshipCategories={relationshipCategories}
      familyCategories={familyCategories}
      locationOptions={locationOptions}
    />
  );
}
