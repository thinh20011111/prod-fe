import React from 'react';
import { Tooltip, Typography } from '@mui/material';
import PropTypes from 'prop-types';

function CollapseText(props) {
  const { text, count, style, placement } = props;
  let newValue = text;
  try {
    if (count > 0) {
      newValue = text.slice(0, count) + '...';
    }
  } catch (error) {}

  return (
    <Tooltip title={text} placement={placement}>
      <Typography style={style}>{newValue}</Typography>
    </Tooltip>
  );
}

CollapseText.propTypes = {
  text: PropTypes.string,
  count: PropTypes.number,
  style: PropTypes.object,
  placement: PropTypes.string
};

export default CollapseText;
