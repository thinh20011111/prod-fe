import _ from 'lodash';
import * as React from 'react';
import { getCityApi, getLocationApi } from 'src/apis/socialPost.api';
import CUWorkStudy from './CUWorkStudy';

export default function FolderList(props) {
  const { userInfo, lifeEvents } = props;
  const [listWork, setListWork] = React.useState<any>([]);
  const [listHighSchool, setListHighSchool] = React.useState<any>([]);
  const [listUniversity, setListUniversity] = React.useState<any>([]);
  const [listCity, setListCity] = React.useState<any>([]);
  const [listSchool, setListSchool] = React.useState<any>([]);
  const [locationOptions, setLocationOptions] = React.useState<any>([]);
  const [loading, setLoading] = React.useState<any>(false);

  const filterWork = () => {
    let arrayWork: any = [];
    let arrayHighSchool: any = [];
    let arrayUniversity: any = [];
    lifeEvents?.map((el: any) =>
      !el?.life_event?.school_type
        ? arrayWork.push(el)
        : el?.life_event?.school_type === 'UNIVERSITY'
        ? arrayUniversity.push(el)
        : el?.life_event?.school_type === 'HIGH_SCHOOL'
        ? arrayHighSchool.push(el)
        : null
    );

    const dataWork = arrayWork.filter(
      el =>
        el?.life_event?.life_event_category?.code === 'work' ||
        el?.life_event?.life_event_category?.code === 'nghi_viec' ||
        el?.life_event?.life_event_category?.code === 'cong_viec_moi' ||
        el?.life_event?.life_event_category?.code === 'thang_chuc' ||
        el?.life_event?.life_event_category?.code === 'nghi_huu'
    );
    setListWork(dataWork);
    setListUniversity(arrayUniversity);
    setListHighSchool(arrayHighSchool);
  };

  React.useEffect(() => {
    filterWork();
  }, [lifeEvents]);

  const getListPages = React.useCallback(
    _.debounce(async (keyword, type) => {
      let response = await getLocationApi({
        keyword: keyword === '' ? '' : keyword,
        suggest_query: type ? type : '',
        limit: 10
      });

      if (response.status === 200) {
        if (type === 'Công ty') {
          setListCity(response.data);
        } else {
          setListSchool(response.data);
        }
        setLoading(false);
      }
    }, 800),
    []
  );

  const fetchListLocation = React.useCallback(
    _.debounce(async params => {
      let res = await getCityApi({ q: params === '' ? '' : params });
      if (res.status === 200) {
        setLocationOptions(res.data);
        setLoading(false);
      }
    }, 800),
    []
  );
  const listInfoOverview = [
    {
      id: 1,
      title: 'Công việc',
      icon: 'fas fa-briefcase fa-xl',
      text: 'Thêm nơi làm việc',
      type: 'work',
      data: listWork
    },
    {
      id: 2,
      title: 'Đại học',
      icon: 'fas fa-graduation-cap fa-xl',
      text: 'Thêm trường cao đẳng/đại học',
      type: 'university',
      data: listUniversity
    },
    {
      id: 3,
      title: 'Trung học',
      icon: 'fas fa-graduation-cap fa-xl',
      text: 'Thêm trường trung học',
      type: 'school',
      data: listHighSchool
    }
  ];

  return (
    <>
      <CUWorkStudy
        userInfo={userInfo}
        listInfoOverview={listInfoOverview}
        classify={'WorkStudy'}
        getListPages={getListPages}
        listCity={listCity}
        setListCity={setListCity}
        listSchool={listSchool}
        setListSchool={setListSchool}
        setLocationOptions={setLocationOptions}
        fetchListLocation={fetchListLocation}
        locationOptions={locationOptions}
        loadingAuto={loading}
        setLoadingAuto={setLoading}
      />
    </>
  );
}
