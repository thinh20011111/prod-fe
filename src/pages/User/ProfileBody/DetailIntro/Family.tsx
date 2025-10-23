import * as React from 'react';
import _ from 'lodash';
import DialogEdit from './DialogEdit';

export default function FolderList(props) {
  const {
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
      key: 'Thành viên gia đình',
      icon: 'fas fa-heart fa-xl',
      index: 'family',
      isRenderButton: 'isFamily',
      type: 'family',
      text:
        aboutUser?.family_members?.length > 0
          ? 'có thông tin'
          : 'Chưa có thông tin'
    }
  ];
  return (
    <DialogEdit
      lifeEvents={lifeEvents}
      aboutUser={aboutUser}
      setAboutUser={setAboutUser}
      text={'Gia đình'}
      listInfo={listInfoOverview}
      friend={friend}
      relationshipCategories={relationshipCategories}
      familyCategories={familyCategories}
      locationOptions={locationOptions}
    />
  );
}
