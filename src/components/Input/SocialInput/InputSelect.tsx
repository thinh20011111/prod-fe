import * as React from 'react';import CheckIcon from '@mui/icons-material/Check';
import CloseIcon from '@mui/icons-material/Close';
import { styled } from '@mui/material/styles';
import {
  Typography,
  Avatar,
  useAutocomplete,
  AutocompleteGetTagProps
} from '@mui/material';

import PerfectScrollbar from 'react-perfect-scrollbar';
import 'react-perfect-scrollbar/dist/css/styles.css';

const InputWrapper = styled('div')(
  ({ theme }) => `
  width: 300px;
  border: 1px solid ${theme.palette.mode === 'dark' ? '#434343' : '#d9d9d9'};
  background-color: ${theme.palette.mode === 'dark' ? '#141414' : '#fff'};
  border-radius: 10px;
  padding: 1px;
  display: flex;
  flex-wrap: wrap;

  &.focused {
    border-color: ${theme.palette.mode === 'dark' ? '#177ddc' : '#40a9ff'};
    box-shadow: 0 0 0 2px rgba(24, 144, 255, 0.2);
    align-items: center
  }

  & input {
    background-color: ${theme.palette.mode === 'dark' ? '#141414' : '#fff'};
    color: ${
      theme.palette.mode === 'dark'
        ? 'rgba(255,255,255,0.65)'
        : 'rgba(0,0,0,.85)'
    };
    height: 40px;
    box-sizing: border-box;
    padding: 10px 12px;
    width: 0;
    min-width: 30px;
    flex-grow: 1;
    border: 0;
    margin: 0;
    outline: 0;
  }
`
);

interface TagProps extends ReturnType<AutocompleteGetTagProps> {
  label: string;
}

function Tag(props: TagProps) {
  const { label, onDelete, ...other } = props;
  return (
    <div {...other}>
      <span>{label}</span>
      <CloseIcon onClick={onDelete} />
    </div>
  );
}

const StyledTag = styled(Tag)<TagProps>(
  ({ theme }) => `
  display: flex;
  align-items: center;
  height: 24px;
  margin: 2px;
  line-height: 22px;
  background-color: ${
    theme.palette.mode === 'dark' ? 'rgba(255,255,255,0.08)' : '#fafafa'
  };
  border: 1px solid ${theme.palette.mode === 'dark' ? '#303030' : '#e8e8e8'};
  border-radius: 2px;
  box-sizing: content-box;
  padding: 0 4px 0 10px;
  outline: 0;
  overflow: hidden;

  &:focus {
    border-color: ${theme.palette.mode === 'dark' ? '#177ddc' : '#40a9ff'};
    background-color: ${theme.palette.mode === 'dark' ? '#003b57' : '#e6f7ff'};
  }

  & span {
    overflow: hidden;
    white-space: nowrap;
    text-overflow: ellipsis;
  }

  & svg {
    font-size: 12px;
    cursor: pointer;
    padding: 4px;
  }
`
);

const Listbox = styled('ul')(
  ({ theme }) => `
  margin: 2px 0 0;
  padding: 0;
  list-style: none;
  background-color: ${theme.palette.mode === 'dark' ? '#141414' : '#fff'};
  overflow: hidden;
  border-radius: 4px;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.15);
  z-index: 1;

  & li {
    padding: 5px 12px;
    display: flex;

    & p {
      flex-grow: 1;
    }

    & svg {
      color: transparent;
    }
  }

  & li[aria-selected='true'] {
    background-color: ${theme.palette.mode === 'dark' ? '#2b2b2b' : '#ECF3FF'};
    font-weight: 600 !important;

    & svg {
      color: #1890ff;
    }
  }

  & li[data-focus='true'] {
    background-color: ${theme.palette.mode === 'dark' ? '#003b57' : '#e6f7ff'};
    cursor: pointer;

    & svg {
      color: currentColor;
    }
  }
`
);

export default function CustomizedHook(props) {
  const {
    placeholder,
    style,
    multiple,
    onChange,
    optionsSelected,
    options,
    isSearchServer,
    setKeyword,
    styleInput,
    handleInputChange,
    styleLifeEvent
  } = props;

  //Cách truyền params vào:
  // isSearchServer: Nếu là search server thì truyền vào là true, còn không thì không truyền
  // options = [
  // {
  //   id: '',
  //   title: ''
  // }
  // ]
  // optionsSelected: Nếu là multiple = false thì truyền object data, nếu là true thì truyền mảng object
  //onChange: hàm để setState
  //style: style của ô input

  const {
    getRootProps,
    getInputProps,
    getTagProps,
    getListboxProps,
    getOptionProps,
    groupedOptions,
    value,
    focused,
    setAnchorEl
  }: any = useAutocomplete({
    id: 'customized-hook-demo',
    defaultValue: multiple
      ? optionsSelected
        ? optionsSelected
        : []
      : optionsSelected
      ? optionsSelected
      : null,
    multiple: multiple ? true : false,
    options: options ?? [],
    getOptionLabel: option => option?.title

    // getOptionLabel: option => option?.url,
  });
  const styleFlex = {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center'
  };

  React.useEffect(() => {
    if (value || (value && Array.isArray(value) && value.length)) {
      onChange && onChange(value);
    }
  }, [JSON.stringify(value)]);

  return (
    <div style={{ position: 'relative', ...styleLifeEvent }}>
      <div {...getRootProps()}>
        <InputWrapper
          ref={setAnchorEl}
          className={focused ? 'focused' : ''}
          style={style}
        >
          {multiple &&
            (value && Array.isArray(value) ? value : [value])?.map(
              (option: any, index: number) => (
                <StyledTag label={option?.title} {...getTagProps({ index })} />
              )
            )}

          <input
            style={{ borderRadius: 10 }}
            placeholder={value && Object.keys(value).length ? '' : placeholder}
            {...getInputProps()}
          />
        </InputWrapper>
      </div>
      <div
        style={{
          position: 'absolute',
          bottom: 50,
          zIndex: 10000,
          ...styleInput
        }}
      >
        {groupedOptions?.length > 0 ? (
          <Listbox
            sx={{
              width: style.boxWidth
                ? `${style.boxWidth}px !important`
                : '100% !important',
              height: style.boxHeight
                ? `${style.boxHeight}px !important`
                : '100% !important'
            }}
            {...getListboxProps()}
          >
            <PerfectScrollbar
              options={{ suppressScrollX: true }}
              style={{
                width: style.width,
                height: 250
              }}
            >
              {groupedOptions?.map((option, index) => (
                <li
                  key={index + 'inputSelect'}
                  style={{
                    ...styleFlex,
                    '&:hover': {
                      backgroundColor: '#ECF3FF !important',
                      cursor: 'pointer !important'
                    }
                  }}
                  {...getOptionProps({ option, index })}
                >
                  <div style={styleFlex}>
                    {option?.avatar && (
                      <Avatar
                        style={{ width: 28, height: 28, marginRight: 10 }}
                        src={option.avatar}
                      />
                    )}

                    <div>
                      <Typography style={{ fontSize: 15 }}>
                        {option?.title}
                      </Typography>
                      <Typography style={{ fontSize: 12, color: '#65676b' }}>
                        {option?.subTitle}
                      </Typography>
                    </div>
                  </div>

                  <CheckIcon fontSize="small" />
                </li>
              ))}
            </PerfectScrollbar>
          </Listbox>
        ) : null}
      </div>
    </div>
  );
}
