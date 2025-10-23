import {
  Autocomplete,
  Box,
  Chip,
  FormHelperText,
  IconButton,
  ListItem,
  TextField,
  Theme,
  Typography
} from '@mui/material';
import { makeStyles } from '@mui/styles';
import { styled } from '@mui/system';
import React from 'react';
import AddIcon from '@mui/icons-material/Add';
import ClearIcon from '@mui/icons-material/Clear';

const useStyles = makeStyles((theme: Theme) => ({
  button: {
    margin: theme.spacing(1)
  },
  input: {
    display: 'none'
  },
  root: {
    backgroundColor: '#f5f5f5',
    padding: '4px'
  },
  inputRoot: {
    borderRadius: '4px',
    padding: '3px !important',
    '&$inputFocused $notchedOutline': {
      borderColor: 'green'
    }
  },
  wrapAddButton: {
    display: 'flex',
    justifyContent: 'space-between',
    gap: '10px',
    alignItems: 'center',
    marginTop: '10px'
  },
  wrapOptions: {
    '&:hover': {
      backgroundColor: 'rgba(0, 0, 0, 0.08)',
      cursor: 'pointer'
    }
  },
  iconOffline: {
    backgroundColor: '#999',
    color: '#fff',
    height: 25,
    width: 25,
    margin: '0 5px'
  }
}));

const GroupHeader = styled('div')(({ theme }) => ({
  padding: '4px 8px',
  color: '#999'
}));

const GroupItems = styled('ul')({
  padding: 0
});

const AutoCompleteSearch = props => {
  const {
    formik,
    field,
    onChange,
    options,
    multiple,
    placeholder,
    value,
    defaultValue,
    limitTags,
    disableCloseOnSelect,
    handleDelete,
    getApiByKey,
    helperText,
    index,
    disabled
  } = props;

  const classes = useStyles();

  const handleOnChange = (event, value) => {
    if (multiple) {
      if (value.length <= limitTags) {
        formik.setFieldValue(field, value ? value : []);
      }
    } else {
      formik.setFieldValue(field, value ? value : '');
    }
  };

  const limitValues =
    formik.values?.product_attribute_informations_attributes[index]?.value
      ?.length;

  return (
    <>
      <Autocomplete
        value={formik ? formik.values[field] : ''}
        disableCloseOnSelect={disableCloseOnSelect}
        noOptionsText={
          <>
            <Typography>Không có kết quả</Typography>
            <Box className={classes.wrapAddButton}>
              <Typography
                sx={{
                  border: '1px solid #999',
                  borderRadius: '8px',
                  width: '100%',
                  padding: '2px 5px'
                }}
              >
                {''}
              </Typography>
              <IconButton
                className={classes.iconOffline}
                // onClick={() => onChange(text)}
              >
                <AddIcon />
              </IconButton>
            </Box>
          </>
        }
        groupBy={option =>
          option.is_default || Object.keys(option).includes('icon')
            ? ''
            : 'Tự điền'
        }
        renderGroup={params => (
          <li key={params.key}>
            <GroupHeader>{params.group}</GroupHeader>
            <GroupItems>{params.children}</GroupItems>
          </li>
        )}
        getOptionDisabled={option => {
          const firstIndexMatch =
            formik.values?.product_attribute_informations_attributes[
              index
            ]?.value?.findIndex?.(item => item?.id === option?.id);

          if (limitValues === limitTags && firstIndexMatch < 0) {
            return true;
          }

          return false;
        }}
        multiple={multiple}
        options={options}
        limitTags={limitTags}
        getOptionLabel={(option: any) => {
          if (typeof option === 'string') {
            return option;
          }
          return option.value ?? option.name ?? '';
        }}
        renderTags={(value, getTagProps) =>
          value.map((option, index) => (
            <Chip
              size="small"
              label={option.value ?? option}
              {...getTagProps({ index })}
            />
          ))
        }
        renderOption={(props, option, { selected }) => (
          <ListItem
            {...props}
            secondaryAction={
              !option.is_default &&
              !Object.keys(option).includes('icon') && (
                <IconButton
                  className={classes.iconOffline}
                  onClick={() => handleDelete(option.id)}
                >
                  <ClearIcon fontSize="small" />
                </IconButton>
              )
            }
          >
            <Typography>{option.value ?? option.name}</Typography>
          </ListItem>
        )}
        onChange={handleOnChange}
        defaultValue={defaultValue || []}
        renderInput={params => (
          <TextField
            {...params}
            fullWidth
            value={formik ? formik.values[field] : ''}
            variant="outlined"
            placeholder={placeholder}
            onChange={e => {
              formik.setFieldValue(field, e.target.value);
              getApiByKey && getApiByKey(e.target.value);
            }}
            InputProps={{
              ...params.InputProps,
              classes: {
                root: classes.inputRoot
              }
            }}
          />
        )}
        disabled={disabled}
      />

      {helperText && (
        <FormHelperText error={Boolean(formik.errors[field])}>
          {formik.errors?.[field]?.id}
        </FormHelperText>
      )}
    </>
  );
};

export default AutoCompleteSearch;
