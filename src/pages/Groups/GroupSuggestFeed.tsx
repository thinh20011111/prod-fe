import React from 'react';import Carousel from 'src/components/Carousel';
import { useHistory } from 'react-router-dom';
import { getListGroupApi } from 'src/apis/socialGroup';
import GroupListItem from './GroupCenter/GroupListItem';
import { useDispatch, useSelector } from 'react-redux';
import { saveGroupSuggest } from 'src/store/action/saveCacheAction';

const MomentHot = () => {
  const groupSuggest = useSelector((state: any) => {
    return state.saveCacheReducer.groupSuggest;
  });
  const history = useHistory();
  const [listData, setListData] = React.useState([]);
  const dispatch = useDispatch();

  const action = () => {
    history.push('/groups/discover');
  };

  const fetchGroup = async () => {
    let response = await getListGroupApi({
      limit: 6,
      tab: 'featured'
    });
    if (response.status === 200) {
      setListData(response.data);
      dispatch(saveGroupSuggest(response.data));
    }
  };

  React.useEffect(() => {
    if (!!groupSuggest) {
      setListData(groupSuggest);
    } else {
      fetchGroup();
    }
  }, [JSON.stringify(groupSuggest)]);

  const GroupItem = (item, index) => {
    return (
      <GroupListItem
        key={index}
        group={item}
        styleCustom={{ image: 200, card: '100%' }}
        textCollapse={'collapse'}
        styleCard={{ maxHeight: '460px', height: '100%' }}
      />
    );
  };

  return listData.length >= 6 ? (
    <div>
      <Carousel
        iconTitle={<i className="fa-solid fa-users-medical fa-xl"></i>}
        title="Nhóm nổi bật, tham gia cùng bạn bè"
        component={GroupItem}
        data={listData}
        action={action}
        itemComponentStyle={{ minHeight: 415 }}
        styleRoot={{ minHeight: 530 }}
      />
    </div>
  ) : null;
};

export default MomentHot;
