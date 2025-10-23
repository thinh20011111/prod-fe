import { Autocomplete, TextField, Typography } from '@mui/material';
import React from 'react';
import { styled } from '@mui/material/styles';
import { Theme, Box, Chip } from '@mui/material';
import { TextFieldProps } from '@mui/material/TextField';
import { OutlinedInputProps } from '@mui/material/OutlinedInput';
import { makeStyles } from '@mui/styles';
import { buttonColor } from 'src/constants/styles';

const RedditTextField = styled((props: TextFieldProps) => (
  <TextField
    InputProps={{ disableUnderline: true } as Partial<OutlinedInputProps>}
    {...props}
  />
))(({ theme }) => ({
  '& .MuiFilledInput-root': {
    border: '1px solid #e2e2e1',
    overflow: 'hidden',
    borderRadius: 4,
    backgroundColor: theme.palette.mode === 'light' ? '#ffffff' : '#c41f1f',
    transition: theme.transitions.create([
      'border-color',
      'background-color'
      // 'box-shadow'
    ]),
    '&:hover': {
      backgroundColor: 'transparent'
    },
    '&.Mui-focused': {
      backgroundColor: 'transparent',
      // boxShadow: `${alpha(theme.palette.primary.main, 0.25)} 0 0 0 2px`,
      borderColor: theme.palette.primary.main
    }
  }
}));

const useStyles = makeStyles((theme: Theme) => ({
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
  }
}));

function AutocompleteCategoryPage(props) {
  const {
    formik,
    setCategoriesOptions,
    categoriesOptions,
    fetchCategoriesPage,
    style,
    placeholder
  } = props;
  const classes = useStyles();

  return (
    <Autocomplete
      disableClearable
      multiple
      noOptionsText={
        <Typography className={classes.noOptionsText}>Hãy nhập gì đó để bắt đầu</Typography>
      }
      value={formik.values.page_category_ids}
      options={categoriesOptions}
      getOptionLabel={(optionId: any) =>
        categoriesOptions.find((option: any) => option?.id === optionId.id)
          ?.text
      }
      renderOption={(props: any, option: any) => {
        let optionSelected: any = formik.values.page_category_ids.find(
          (el: any) => el.id === option.id
        );
        return (
          !optionSelected && (
            <Box {...props}>
              <Box>{option.text}</Box>
            </Box>
          )
        );
      }}
      filterSelectedOptions
      renderTags={(tagValue, getTagProps) => {
        return (
          <div style={{ margin: '5px 5px 10px 0px' }}>
            {tagValue.map((optionId, index) =>
              index < 3 ? (
                <Chip
                  style={{
                    fontSize: '15px',
                    fontWeight: 600,
                    color: buttonColor.backgroundColor,
                    backgroundColor: '#e7f3ff',
                    fontFamily:
                      '"Segoe UI","Roboto", Helvetica, Arial, sans-serif',
                    borderRadius: '10px',
                    overflowWrap: 'break-word',
                    height: 'auto'
                  }}
                  deleteIcon={
                    <i
                      style={{
                        fontSize: '15px',
                        color: buttonColor.backgroundColor,
                        fontWeight: 600,
                        padding: '0px 5px 0px 2px'
                      }}
                      className="fa-light fa-xmark"
                    ></i>
                  }
                  label={
                    <p
                      style={{
                        overflowWrap: 'break-word',
                        whiteSpace: 'normal',
                        textOverflow: 'clip',
                        padding: '3px 0px'
                      }}
                    >
                      {
                        categoriesOptions?.find(
                          (option: any) => option?.id === optionId.id
                        )?.text
                      }
                    </p>
                  }
                  {...getTagProps({ index })}
                />
              ) : null
            )}
          </div>
        );
      }}
      forcePopupIcon={false}
      limitTags={3}
      renderInput={params => (
        <RedditTextField
          {...params}
          label={placeholder}
          variant="filled"
          style={{ marginTop: 11, width: 310, fontWeight: '700', ...style }}
          InputProps={{ ...params.InputProps, disableUnderline: true }}
          onChange={event => {
            if (event.target.value) {
              fetchCategoriesPage(event.target.value);
            }
            if (
              !event.target.value &&
              formik.values.page_category_ids.length === 0
            ) {
              setCategoriesOptions([]);
            }
          }}
          error={
            formik.touched.page_category_ids &&
            Boolean(formik.errors.page_category_ids)
          }
          helperText={
            formik.touched.page_category_ids && formik.errors.page_category_ids
          }
        />
      )}
      onChange={(_, value) => {
        if (value.length === 0) {
          setCategoriesOptions([]);
        }
        if (value?.length < 4) {
          formik.setFieldValue('page_category_ids', value);
        }
      }}
      getOptionDisabled={(option: any) =>
        formik.values.page_category_ids.length === 3
      }
    />
  );
}

export default AutocompleteCategoryPage;
