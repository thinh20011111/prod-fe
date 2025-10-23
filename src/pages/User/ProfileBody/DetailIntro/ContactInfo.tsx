import * as React from 'react';
import _ from 'lodash';

import DialogEdit from './DialogEdit';

type DataTypeGender = {
  male: string;
  female: string;
  other: string;
};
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

  const convertGender: DataTypeGender = {
    male: 'Nam',
    female: 'Nữ',
    other: 'Khác'
  };

  const renderBirthday = () => {
    if (
      userInfo?.birth_date &&
      userInfo?.birth_month &&
      !userInfo?.birth_year
    ) {
      return `${userInfo?.birth_date} tháng ${userInfo?.birth_month}`;
    } else if (
      userInfo?.birth_year &&
      !userInfo?.birth_date &&
      !userInfo?.birth_month
    ) {
      return userInfo?.birth_year;
    } else if (
      userInfo?.birth_date &&
      userInfo?.birth_month &&
      userInfo?.birth_year
    ) {
      return `${userInfo?.birth_date} tháng ${userInfo?.birth_month}, ${userInfo?.birth_year}`;
    } else {
      return 'Chưa có thông tin';
    }
  };

  const listInfoOverview = [
    {
      key: 'Tiểu sử',
      icon: 'fa-solid fa-book-open-reader fa-xl',
      index: 'description',
      isRenderButton: 'isDescription',
      type: 'textField',
      text: userInfo?.description ? userInfo?.description : 'Chưa có thông tin'
    },
    {
      key: 'Giới tính',
      icon: 'fa-solid fa-mars-and-venus fa-xl',
      index: 'gender',
      isRenderButton: 'isGender',
      type: 'gender',
      text: userInfo?.gender
        ? convertGender[userInfo?.gender]
        : 'Chưa có thông tin'
    },
    {
      key: 'Ngày sinh',
      icon: 'fa-solid fa-cake-candles fa-xl',
      index: 'date',
      isRenderButton: 'isDate',
      type: 'date',
      text: renderBirthday()
    },
    {
      key: 'Biệt danh',
      icon: 'fa-solid fa-signature fa-xl',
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
      text={'Thông tin cơ bản'}
      listInfo={listInfoOverview}
      friend={friend}
      relationshipCategories={relationshipCategories}
      familyCategories={familyCategories}
      locationOptions={locationOptions}
    />
  );
}
