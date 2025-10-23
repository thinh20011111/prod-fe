import { FormControl, TextField, Typography } from '@mui/material';
import { makeStyles } from '@mui/styles';
import { debounce } from 'lodash';
import React, { useCallback } from 'react';

import './input.css';

const useStyles = makeStyles((theme: any) => ({
  input: {
    '&::placeholder': {
      fontFamily:
        "'Segoe UI',Roboto, Tahoma, Geneva, Verdana, sans-serif !important"
    },
    fontFamily:
      "'Segoe UI',Roboto, Tahoma, Geneva, Verdana, sans-serif !important"
  },
  styleInput: {
    '& input::-webkit-outer-spin-button, & input::-webkit-inner-spin-button': {
      '-webkit-appearance': 'none',
      margin: 0
    },
    '& .MuiInputBase-root': {
      padding: '0px',
      backgroundColor: theme.palette.background.primary
    },
    '& .MuiInputBase-input': {
      borderRadius: 10,
      position: 'relative',
      // border: '1px solid #ced4da',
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
      ].join(',')
      // '&:focus': {
      //   boxShadow: `${alpha(theme.palette.primary.main, 0.25)} 0 0 0 0.2rem`,
      //   borderColor: theme.palette.primary.main
      // }
    },
    '& .Mui-disabled': {
      // WebkitTextFillColor: theme.palette.mode === 'dark' ? ' #fff' : '#000',
      backgroundColor: 'transapent'
    },
    '& .MuiFormHelperText-root': {
      color: 'red !important'
    }
    // '& .MuiTypography-root': {
    //   color: 'red !important'
    // }
  },
  cssLabel: {
    fontFamily:
      "'Segoe UI',Roboto, Tahoma, Geneva, Verdana, sans-serif !important"
  }
}));

interface Props {
  formik?: any;
  label?: String;
  placeholder?: String | any;
  field?: any;
  id?: String | any;
  rows?: any;
  autoComplete?: boolean | any;
  required?: boolean;
  autoFocus?: boolean;
  size?: any;
  styleInput?: React.CSSProperties;
  multiline?: boolean;
  fullWidth?: boolean;
  defaultValue?: any;
  action?: any;
  disabled?: boolean;
  inputProps?: any;
  style?: React.CSSProperties;
  styleTitle?: React.CSSProperties;
  title?: String;
  secondTitle?: String;
  styleSecondTitle?: React.CSSProperties;
  error?: boolean;
  helperText?: String;
  value?: any;
  type?: String | any;
  onKeyPress?: any;
}

const SocialInputField = (props: Props) => {
  const {
    formik,
    label,
    placeholder,
    field,
    id,
    rows,
    autoComplete,
    required,
    autoFocus,
    size,
    styleInput,
    multiline,
    fullWidth,
    defaultValue,
    action,
    disabled,
    inputProps,
    style,
    styleTitle,
    title,
    secondTitle,
    styleSecondTitle,
    error,
    helperText,
    value,
    type,
    onKeyPress
  } = props;

  const classes = useStyles();

  const handleBlur = useCallback(() => {
    formik.setFieldTouched(field, true);
  }, []);

  const handleTextChange = debounce(event => {
    action(event.target.value);
  }, 500);

  const textFieldRef: any = React.useRef(null);

  React.useEffect(() => {
    if (type === 'number') {
      const handleWheel = e => e.preventDefault();
      textFieldRef.current.addEventListener('wheel', handleWheel);

      return () => {
        textFieldRef.current.removeEventListener('wheel', handleWheel);
      };
    }
  }, [type]);

  return (
    <FormControl style={{ width: '100%', ...style }} variant="standard">
      <div
        style={{
          width: '100%',
          display: 'flex',
          justifyContent: 'space-between'
        }}
      >
        <Typography sx={{ ...styleTitle }}>{title}</Typography>
        <Typography sx={{ ...styleSecondTitle }}>{secondTitle}</Typography>
      </div>
      <TextField
        ref={textFieldRef}
        required={required}
        fullWidth={fullWidth}
        placeholder={placeholder}
        type={type}
        id={id}
        label={label}
        name={field ?? 'field'}
        size={size}
        rows={rows}
        multiline={multiline}
        autoComplete={autoComplete}
        autoFocus={autoFocus}
        defaultValue={defaultValue}
        value={value ? value : formik.values[field]}
        onBlur={handleBlur}
        onChange={e => {
          if (defaultValue) {
            handleTextChange(e);
          } else {
            action(e.target.value);
          }
        }}
        onKeyPress={onKeyPress}
        disabled={disabled}
        error={error}
        helperText={helperText}
        InputLabelProps={{
          classes: {
            root: classes.cssLabel
          }
        }}
        InputProps={inputProps}
        sx={styleInput}
        className={classes.styleInput}
      />
    </FormControl>
  );
};

export default React.memo(SocialInputField);
