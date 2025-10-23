import React from 'react';
import Carousel from 'src/components/Carousel';
import { useHistory } from 'react-router-dom';
import { getSuggestionPage } from 'src/apis/socialPages.api';
import PageItem from './PageCenter/PageItem';
import { useDispatch, useSelector } from 'react-redux';
import { savePageSuggest } from 'src/store/action/saveCacheAction';

const MomentHot = () => {
  const history = useHistory();
  const [listData, setListData] = React.useState([]);
  const pageSuggest = useSelector((state: any) => {
    return state.saveCacheReducer.pageSuggest;
  });
  const dispatch = useDispatch();

  const action = () => {
    history.push('/pages/discover');
  };

  const fetchPages = async () => {
    let res: any = await getSuggestionPage({
      limit: 6
    });
    if (res.status === 200) {
      setListData(res.data);
      dispatch(savePageSuggest(res.data));
    }
  };

  React.useEffect(() => {
    if (!!pageSuggest) {
      setListData(pageSuggest);
    } else {
      fetchPages();
    }
  }, [JSON.stringify(pageSuggest)]);

  const PageItemRender = (item, index) => {
    return (
      <div key={index}>
        <PageItem page={item} stylePage={{ minHeight: 390 }} />
      </div>
    );
  };

  return (
    <div>
      {listData.length ? (
        <Carousel
          iconTitle={<i className="fa-solid fa-page"></i>}
          title="Trang nổi bật gợi ý cho bạn"
          component={PageItemRender}
          data={listData}
          action={action}
          itemComponentStyle={{ minHeight: 390 }}
          styleRoot={{ minHeight: 500 }}
        />
      ) : null}
    </div>
  );
};

export default MomentHot;
