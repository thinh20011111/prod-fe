import * as React from 'react';
import _ from 'lodash';

import DialogEdit from './DialogEdit';

export default function FolderList(props) {
  const {
    relationshipInfo,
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
            <span style={{ fontWeight: 600 }}>
              {relationshipInfo?.partner?.display_name
                ? relationshipInfo?.partner?.display_name
                : relationshipInfo?.partner?.username}
            </span>{' '}
          </span>
        )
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
      text={'Mối quan hệ'}
      listInfo={listInfoOverview}
      friend={friend}
      relationshipCategories={relationshipCategories}
      familyCategories={familyCategories}
      locationOptions={locationOptions}
    />
  );
}
