import * as React from 'react';
import Family from './Family';
import Relationship from './Relationship';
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
      <Relationship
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
      <Family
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
