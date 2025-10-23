import { Typography } from '@mui/material';
import { makeStyles } from '@mui/styles';
import * as React from 'react';
import { useSelector } from 'react-redux';
import { useHistory } from 'react-router-dom';
import {
  getCalendarRecruitApi,
  getSuggestionRecruitApi
} from 'src/apis/socialRecruit.api';
import ButtonCustom from 'src/components/Button/Button';
import SocialInfinityScroll from 'src/components/SocialInfinityScroll';
import { boxShadow, buttonColor } from 'src/constants/styles';
import DiscoveryRecruitFilter from './Filter/DiscoveryRecruitFilter';
import { useFormik } from 'formik';

const useStyles = makeStyles((theme: any) => ({
  rootDiv: {
    border: '1px solid rgba(0,0,0,0.1)',
    backgroundColor: theme.palette.background.primary,
    borderRadius: '10px !important',
    margin: '10px',
    width: '100%',
    padding: '0 10px 12px 10px',
    minWidth: '400px',
    maxWidth: '1200px',
    ...boxShadow
  },
  textHelp: {
    color: '#65676b',
    fontSize: 11,
    fontFamily: 'inherit'
  },
  noOptionsText: {
    fontSize: '15px',
    margin: '5px',
    display: 'flex',
    justifyContent: 'center',
    color: '#8a8d91'
  },
  feedPreview: {
    width: '100%',
    padding: '0px 10px',
    backgroundColor: theme.palette.mode === 'dark' ? '#242526' : '#fff',
    borderRadius: '10px'
  },
  backGroundSkeleton: {
    background: theme.palette.scrollY.color
  },
  boxHome: {
    display: 'flex',
    width: '100%',
    justifyContent: 'space-between',
    alignItems: 'center'
  },
  boxList: {
    display: 'flex',
    justifyContent: 'start',
    alignItems: 'center',
    flexDirection: 'column',
    height: '90vh'
  },
  boxItem: {
    display: 'flex',
    flexDirection: 'column',
    borderRadius: '12px',
    margin: '0px 12px 12px'
  }
}));

const notDatas = () => {
  return (
    <div style={{ fontSize: '20px', fontWeight: 'bold', margin: 'auto' }}>
      Không có dữ liệu
    </div>
  );
};

interface RecruitHomeProps {
  recruitList?: any;
  renderListRecruit?: any;
  optionsButtonMoreAction?: any;
  renderCardRecruit?: any;
  optionShare?: any;
  type?: string;
  category_id?: string;
}

const RecruitHome: React.FC<RecruitHomeProps> = props => {
  const classes = useStyles();
  const {
    recruitList,
    renderListRecruit,
    optionsButtonMoreAction,
    renderCardRecruit,
    optionShare,
    type,
    category_id
  } = props;
  const history = useHistory();

  const categories =
    useSelector((state: any) => state?.recruitReducer?.category) || [];
  const formikFilter = useFormik({
    initialValues: {
      work_experience: null as any,
      recruit_category_id: null as any,
      rank_salary: null as any,
      working_form: null as any,
      salary_min: '',
      salary_max: '',
      province: null as any
    },
    onSubmit: values => {}
  });

  const checkParams = () => {
    if (type === 'categories') {
      const paramsCategories = {
        province_id: formikFilter.values.province?.id,
        working_form: formikFilter.values.working_form?.id,
        salary_min: formikFilter.values.rank_salary?.salary_min,
        salary_max: formikFilter.values.rank_salary?.salary_max,
        work_experience: formikFilter.values.work_experience?.name
      };
      return {
        recruit_category_id: category_id,
        visibility: 'public',
        time: 'now',
        ...paramsCategories
      };
    }
    const paramsHandler = {
      province_id: formikFilter.values.province?.id,
      working_form: formikFilter.values.working_form?.id,
      salary_min: formikFilter.values.rank_salary?.salary_min,
      salary_max: formikFilter.values.rank_salary?.salary_max,
      recruit_category_id: formikFilter.values.recruit_category_id?.id,
      work_experience: formikFilter.values.work_experience?.name
    };
    return {
      exclude_current_user: 'true',
      visibility: 'public',
      time: 'now',
      ...paramsHandler
    };
  };
  const isAllFiltersEmpty = Object.values(formikFilter.values).every(value => {
    if (typeof value === 'string') return value.trim() === ''; // chuỗi rỗng
    if (Array.isArray(value)) return value.length === 0; // mảng rỗng
    if (typeof value === 'object') return value === null; // null
    return value === undefined;
  });
  return (
    <div className={classes.boxList}>
      {recruitList?.length > 0 && !type && (
        <div className={classes.rootDiv}>
          <div className={classes.boxHome}>
            <Typography
              variant="h6"
              fontWeight={700}
              sx={{ margin: '12px 20px' }}
            >
              Tuyển dụng của bạn
            </Typography>
            <ButtonCustom
              label="Xem tất cả"
              style={{
                width: '130px',
                marginRight: '22px',
                color: buttonColor.backgroundColor
              }}
              action={() => history.push('/recruits/interested')}
            />
          </div>
          <div className={classes.boxItem}>
            {recruitList?.length
              ? recruitList.map((el: any) =>
                  renderListRecruit(el, true, {
                    options: optionsButtonMoreAction(el),
                    styleListMenu: { width: '328px' }
                  })
                )
              : null}
          </div>
        </div>
      )}
      <div className={classes.rootDiv}>
        <div className={classes.boxHome}>
          <Typography
            variant="h5"
            fontWeight={700}
            sx={{ margin: '12px 10px 12px 0px' }}
          >
            {type === 'categories'
              ? categories?.filter(item => item?.id === category_id)[0]?.text
              : 'Khám phá tin tuyển dụng'}
          </Typography>
        </div>
        <DiscoveryRecruitFilter formik={formikFilter} type={type} />
        {console.log(isAllFiltersEmpty)}
        <SocialInfinityScroll
          noData={notDatas()}
          renderItem={(recruit: any) =>
            renderCardRecruit(
              recruit,
              { style: { width: '68%', margin: '0px 8px' } },
              {
                options: optionShare(recruit),
                styleListMenu: { width: '328px' }
              }
            )
          }
          typeLoadMore="maxId"
          limit={10}
          apiGetData={
            isAllFiltersEmpty ? getSuggestionRecruitApi : getCalendarRecruitApi
          }
          params={checkParams()}
          sm={6}
          lg={4}
          xl={3}
          md={12}
          styleRoot={{ boxSizing: 'border-box' }}
        />
      </div>
    </div>
  );
};

export default RecruitHome;
