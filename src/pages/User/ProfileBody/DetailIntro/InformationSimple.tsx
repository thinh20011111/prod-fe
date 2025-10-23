import * as React from 'react';
import BasicInfo from './BasicInfo';
import ContactInfo from './ContactInfo';
import SocialInfo from './SocialInfo';
export default function FolderList(props) {
  const {
    aboutUser,
    setAboutUser,
    friend,
    setFriend,
    relationshipCategories,
    setRelationshipCategories,
    familyCategories,
    setFamilyCategories,
    locationOptions,
    setLocationOptions
  } = props;

  return (
    <>
      <BasicInfo
        setAboutUser={setAboutUser}
        aboutUser={aboutUser}
        userInfo={aboutUser?.general_information}
        relationshipInfo={aboutUser?.account_relationship}
        friend={friend}
        setFriend={setFriend}
        relationshipCategories={relationshipCategories}
        setRelationshipCategories={setRelationshipCategories}
        familyCategories={familyCategories}
        setFamilyCategories={setFamilyCategories}
        locationOptions={locationOptions}
        setLocationOptions={setLocationOptions}
      />
      <SocialInfo
        setAboutUser={setAboutUser}
        aboutUser={aboutUser}
        userInfo={aboutUser?.general_information}
        relationshipInfo={aboutUser?.account_relationship}
        friend={friend}
        setFriend={setFriend}
        relationshipCategories={relationshipCategories}
        setRelationshipCategories={setRelationshipCategories}
        familyCategories={familyCategories}
        setFamilyCategories={setFamilyCategories}
        locationOptions={locationOptions}
        setLocationOptions={setLocationOptions}
      />
      <ContactInfo
        setAboutUser={setAboutUser}
        aboutUser={aboutUser}
        userInfo={aboutUser?.general_information}
        relationshipInfo={aboutUser?.account_relationship}
        friend={friend}
        setFriend={setFriend}
        relationshipCategories={relationshipCategories}
        setRelationshipCategories={setRelationshipCategories}
        familyCategories={familyCategories}
        setFamilyCategories={setFamilyCategories}
        locationOptions={locationOptions}
        setLocationOptions={setLocationOptions}
      />
    </>
  );
}
