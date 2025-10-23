import { Typography } from '@mui/material';import React from 'react';
import DataItem from './DataItem';
import { useSelector } from 'react-redux';
const FamilyRelationship = ({ userInfo }) => {
  const listInfoOverview = [
    {
      id: userInfo?.account_relationship?.partner?.id,
      title: 'Mối quan hệ',
      avatar: userInfo?.account_relationship?.partner?.avatar_media,
      keyword: userInfo?.account_relationship === null ? 'special' : '',
      text: (
        <Typography style={{ fontWeight: 500 }}>
          {userInfo?.account_relationship?.partner?.display_name
            ? userInfo?.account_relationship?.partner?.display_name
            : userInfo?.account_relationship?.partner?.username}
        </Typography>
      ),
      subText: userInfo?.account_relationship?.relationship_category?.name
    }
  ];

  let listFamily =
    userInfo?.family_members?.map((item: any, index) => ({
      id: item?.partner?.id,
      title: index === 0 ? 'Thành viên gia đình' : null,
      avatar: item?.partner?.avatar_media,
      text: (
        <Typography style={{ fontWeight: 500 }}>
          {item?.partner?.display_name
            ? item?.partner?.display_name
            : item?.partner?.username}
        </Typography>
      ),
      subText: item?.family_relationship_category?.name
    })) ?? [];

  return <DataItem listItem={[...listInfoOverview, ...listFamily]} />;
};

export default FamilyRelationship;
