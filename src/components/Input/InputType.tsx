import React from 'react';
import AutoCompleteSearch from '../AutoComplete/AutoCompleteSearch';
import TimeDate from '../TimeDate/TimeDate';
import SocialInputField from './SocialInput/SocialInputField';

export default function InputType(props) {
  const { typeInput } = props;
  switch (typeInput) {
    case 'string':
      return <SocialInputField {...props} />;
    case 'options':
      return <AutoCompleteSearch {...props} />;
    case 'date':
      return (
        <TimeDate
          {...props}
          styleInput={{
            '& .MuiFilledInput-root': {
              padding: '0px 8px 2px 12px !important',
              borderRadius: '8px'
            }
          }}
          styleTime={{
            margin: '0px !important'
          }}
        />
      );
    default:
      return null;
  }
}
