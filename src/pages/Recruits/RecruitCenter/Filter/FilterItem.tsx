import { Box, ClickAwayListener, Popper } from '@mui/material';
import React, { useState } from 'react';
import KeyboardArrowDownIcon from '@mui/icons-material/KeyboardArrowDown';
import { HighlightOff } from '@mui/icons-material';
import { makeStyles, useTheme } from '@mui/styles';
import SocialFieldUpdate from 'src/components/SocialFieldUpdate/SocialFieldUpdate';
import { optionRecruitDefault } from 'src/constants/common';
const useStyles = makeStyles((theme: any) => {
  return {
    styleButton: {
      display: 'flex',
      alignItems: 'center',
      padding: '5px',
      backgroundColor: theme.palette.button.inherit.background,
      width: 'fit-content',
      borderRadius: '5px',
      cursor: 'pointer',
      fontSize: '12px',
      fontWeight: 'bold',
      marginRight: '20px'
    },
    styleIcon: {
      fontSize: '12px !important'
    }
  };
});
const FilterItem = ({
  formik,
  textLabel,
  fieldRender,
  fieldShow,
  setOption,
  option
}) => {
  const [openPopper, setOpenPopper] = useState<boolean>(false);
  const classes = useStyles();

  const theme: any = useTheme();
  const anchorRef: any = React.useRef(null);
  const handleToggle = () => {
    setOpenPopper(prevOpen => !prevOpen && fieldRender[0].name === fieldShow);
  };

  const handleClose = event => {
    if (anchorRef.current && anchorRef.current.contains(event.target)) {
      return;
    }
    setOpenPopper(false);
  };

  const defaltOption = () => {
    if (fieldShow === 'province') {
      formik.setValues({
        province: null
      });
      setOption(prev => ({
        ...prev,
        province: 'Địa điểm'
      }));
    } else if (fieldShow === 'work_experience') {
      formik.setValues({
        work_experience: null
      });
      setOption(prev => ({
        ...prev,
        experience: 'Kinh nghiệm làm việc'
      }));
    } else if (fieldShow === 'rank_salary') {
      formik.setValues({
        rank_salary: null
      });
      setOption(prev => ({
        ...prev,
        salary: 'Mức lương'
      }));
    } else if (fieldShow === 'recruit_category_id') {
      formik.setValues({
        recruit_category_id: null
      });
      setOption(prev => ({
        ...prev,
        categories: 'Ngành nghề'
      }));
    } else if (fieldShow === 'working_form') {
      formik.setValues({
        working_form: null
      });
      setOption(prev => ({
        ...prev,
        working_form: 'Hình thức làm việc'
      }));
    }
  };

  const checkDifference = attr => option[attr] !== optionRecruitDefault[attr];

  const renderIcon = () => {
    const fieldMapping = {
      province: 'province',
      work_experience: 'experience',
      rank_salary: 'salary',
      recruit_category_id: 'categories',
      working_form: 'working_form'
    };

    if (fieldMapping[fieldShow] && checkDifference(fieldMapping[fieldShow])) {
      return (
        <HighlightOff
          className={classes.styleIcon}
          sx={{ marginLeft: '6px' }}
          onClick={() => defaltOption()}
        />
      );
    }

    return <KeyboardArrowDownIcon className={classes.styleIcon} />;
  };
  return (
    <Box>
      <div
        ref={anchorRef}
        aria-controls={openPopper ? 'simple-menu' : undefined}
        aria-haspopup="true"
        onClick={handleToggle}
        className={classes.styleButton}
      >
        {textLabel}
        {renderIcon()}
      </div>
      <ClickAwayListener onClickAway={handleClose}>
        <Popper
          id="simple_menu"
          anchorEl={anchorRef.current}
          open={openPopper}
          placement="bottom-start"
          disablePortal
          style={{
            zIndex: 1001,
            minWidth: '250px'
          }}
        >
          <Box
            style={{
              backgroundColor: theme.palette.background.paper,
              borderRadius: '8px'
            }}
          >
            <SocialFieldUpdate
              formik={formik}
              fieldUpdate={fieldRender}
              spacing={0}
              setOption={setOption}
              fieldShow={fieldShow}
            />
          </Box>
        </Popper>
      </ClickAwayListener>
    </Box>
  );
};

export default FilterItem;
