import { Box } from '@mui/material';
import React from 'react';
import { makeStyles, useTheme } from '@mui/styles';
import { getListProvincesApi } from 'src/apis/socialLocation';
import FilterItem from './FilterItem';
import {
  rankSalary,
  workExperience,
  workingForm,
  optionRecruitDefault
} from 'src/constants/common';
import { useDispatch, useSelector } from 'react-redux';
import Button from 'src/components/Button/Button';
import { getRecruitCategoriesReq } from 'src/store/action/socialRecruitAction';

const useStyles = makeStyles((theme: any) => {
  return {
    boxParent: {
      display: 'flex',
      marginBottom: '20px'
    }
  };
});
const DiscoveryRecruitFilter = ({ formik, type }) => {
  const [provinceOptions, setProvinceOptions] = React.useState<any>([]);
  const [option, setOption] = React.useState<any>(optionRecruitDefault);
  const classes = useStyles();
  const dispatch = useDispatch();
  const theme: any = useTheme();
  const categories =
    useSelector((state: any) => state?.recruitReducer?.category) || [];
  const getProvinces = async () => {
    let response = await getListProvincesApi();
    if (response.status === 200) {
      setProvinceOptions(response.data);
    }
  };
  const fetchCategories = () => {
    dispatch(getRecruitCategoriesReq());
  };

  React.useEffect(() => {
    if (!categories.length) {
      fetchCategories();
    }

    getProvinces();
  }, []);
  const fieldUpdateProvince: any = [
    {
      field_type: 'autocomplete',
      name: 'province',
      options: provinceOptions,
      multiple: false,
      setOptions: setProvinceOptions,
      placeholder: 'Tỉnh/Thành phố',
      span: 12,
      style: {
        marginTop: '-22px'
      },
      fontSizeSmall: true
    }
  ];
  const fieldUpdateWorking: any = [
    {
      field_type: 'autocomplete',
      name: 'working_form',
      options: workingForm,
      multiple: false,
      placeholder: '- Chọn hình thức làm việc',
      span: 12,
      style: {
        marginTop: '-22px'
      },
      fontSizeSmall: true
    }
  ];

  const fieldUpdateWorkExperience: any = [
    {
      field_type: 'autocomplete',
      name: 'work_experience',
      options: workExperience,
      multiple: false,
      placeholder: '- Chọn kinh nghiệm',
      span: 12,
      style: {
        marginTop: '-22px'
      },
      fontSizeSmall: true
    }
  ];

  const fieldUpdateCategories: any = [
    {
      field_type: 'autocomplete',
      name: 'recruit_category_id',
      options: categories,
      multiple: false,
      placeholder: '- Chọn ngành nghề',
      span: 12,
      style: {
        marginTop: '-22px'
      },
      fontSizeSmall: true
    }
  ];
  const fieldUpdateRankSalary: any = [
    {
      field_type: 'autocomplete',
      name: 'rank_salary',
      options: rankSalary,
      multiple: false,
      placeholder: '- Chọn mức lương',
      span: 12,
      style: {
        marginTop: '-22px'
      },
      fontSizeSmall: true
    }
  ];
  return (
    <Box className={classes.boxParent}>
      <FilterItem
        formik={formik}
        textLabel={option.province}
        fieldRender={fieldUpdateProvince}
        fieldShow="province"
        setOption={setOption}
        option={option}
      />
      <FilterItem
        formik={formik}
        textLabel={option.working_form}
        fieldRender={fieldUpdateWorking}
        fieldShow="working_form"
        setOption={setOption}
        option={option}
      />
      <FilterItem
        formik={formik}
        textLabel={option.experience}
        fieldRender={fieldUpdateWorkExperience}
        fieldShow="work_experience"
        setOption={setOption}
        option={option}
      />
      {type !== 'categories' && (
        <FilterItem
          formik={formik}
          textLabel={option.categories}
          fieldRender={fieldUpdateCategories}
          fieldShow="recruit_category_id"
          setOption={setOption}
          option={option}
        />
      )}
      <FilterItem
        formik={formik}
        textLabel={option.salary}
        fieldRender={fieldUpdateRankSalary}
        fieldShow="rank_salary"
        setOption={setOption}
        option={option}
      />
      <Button
        label="Đặt lại bộ lọc"
        action={() => {
          formik.setValues({
            work_experience: null,
            recruit_category_id: null,
            working_form: null,
            salary_min: '',
            salary_max: '',
            province: null,
            district: null
          });
          setOption(optionRecruitDefault);
        }}
        style={{
          width: 'fit-content',
          backgroundColor:
            theme.palette.mode === 'dark' ? '#7a7a7a' : '#eaeaea',
          borderRadius: '5px',
          fontSize: '12px',
          height: 'fit-content',
          padding: '5px',
          fontWeight: 'bold !important'
        }}
      />
    </Box>
  );
};

export default DiscoveryRecruitFilter;
