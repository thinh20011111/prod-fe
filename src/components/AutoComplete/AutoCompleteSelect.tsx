import { Autocomplete, TextField } from '@mui/material';
import React from 'react';
import { alpha, styled } from '@mui/material/styles';
import { InputBase } from '@mui/material';
function AutoCompleteLocation(props) {
  let options: any = props.options ?? [];

  function handleChange(value) {
    if (typeof props.onChange === 'function') {
      props.onChange(value);
    }
  }

  const BootstrapInput = styled(InputBase)(({ theme }) => ({
    'label + &': {
      marginTop: theme.spacing(3)
    },
    '& .MuiInputBase-input': {
      borderRadius: 10,
      position: 'relative',
      border: '1px solid #ced4da',
      fontSize: 16,
      padding: '10px 12px',
      transition: theme.transitions.create([
        'border-color',
        'background-color',
        'box-shadow'
      ]),
      // Use the system font instead of the default Roboto font.
      fontFamily: [
        '-apple-system',
        'BlinkMacSystemFont',
        '"Segoe UI"',
        'Roboto',
        '"Helvetica Neue"',
        'Arial',
        'sans-serif',
        '"Apple Color Emoji"',
        '"Segoe UI Emoji"',
        '"Segoe UI Symbol"'
      ].join(','),
      '&:focus': {
        boxShadow: `${alpha(theme.palette.primary.main, 0.25)} 0 0 0 0.2rem`,
        borderColor: theme.palette.primary.main
      }
    }
  }));

  return (
    <div>
      <Autocomplete
        className={props.className}
        value={props.values}
        multiple={props.multiple}
        size="small"
        disablePortal
        disabled={props.disabled}
        id={props.id}
        options={options}
        style={props.style}
        onChange={(event, values) => {
          handleChange(values);
        }}
        renderInput={params => (
          // <TextField
          //   required={props.required}
          //   {...params}
          //   name={props.name}
          //   label={props.label}
          // />
          <BootstrapInput
            placeholder={props.label}
            {...params}
            name={props.name}
          />
        )}
      />
    </div>
  );
}

export default AutoCompleteLocation;
