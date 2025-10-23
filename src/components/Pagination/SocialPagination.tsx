import { FormControl, MenuItem, Pagination, Select } from '@mui/material';
import { makeStyles } from '@mui/styles';
import React from 'react';

const useStyles = makeStyles(theme => ({
  paginationContainer: {
    display: 'flex',
    justifyContent: 'end',
    alignItems: 'center',
    margin: '20px 20px',
    gap: '20px'
  },
  formControl: {
    minWidth: '100px'
  },
  selectInput: {
    padding: '6px 18px !important'
  }
}));

const SocialPagination = props => {
  const {
    count,
    page,
    onChange,
    rowsPerPage,
    onChangeRowsPerPage,
    renderItem
  } = props;
  const classes = useStyles();

  return (
    <div className={classes.paginationContainer}>
      <Pagination
        count={count}
        page={page}
        onChange={onChange}
        renderItem={renderItem}
      />
      <FormControl className={classes.formControl}>
        <Select
          value={rowsPerPage}
          onChange={onChangeRowsPerPage}
          sx={{
            // '&.MuiOutlinedInput-input': {
            paddingRight: '14px !important'
            // }
          }}
          inputProps={{
            className: classes.selectInput
          }}
        >
          <MenuItem value={5}>5/trang</MenuItem>
          <MenuItem value={10}>10/trang</MenuItem>
          <MenuItem value={25}>25/trang</MenuItem>
        </Select>
      </FormControl>
    </div>
  );
};

export default SocialPagination;
