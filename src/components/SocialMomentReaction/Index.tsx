import React from 'react';
import { makeStyles } from '@mui/styles';
import { Theme, Typography } from '@mui/material';
import { useRouteMatch } from 'react-router-dom';
import { shortenLargeNumber } from 'src/common/number';
import { EnumEmojiReactType } from 'src/constants/enum/emojiReact';
import { reactionPostApi, unReactionPostApi } from 'src/apis/socialPost.api';
import _ from 'lodash';
import { useSelector } from 'react-redux';
import { RolePreviewEdit } from 'src/store/reducer/socialPageReducer';

const SocialMomentReaction = (props: any) => {
  const { postMoment, setPostMoment, setOpenPreview, setIsLoadMore } = props;
  const match = useRouteMatch();
  const roleInteract: RolePreviewEdit = useSelector(
    (state: any) => state.pageReducer.rolePreviewEdit
  );
  const useStyles = makeStyles((theme: Theme) => ({
    wrapReaction: {
      width: 48,
      height: 48,
      borderRadius: '50%',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      '&:hover': {
        cursor: 'pointer'
      },
      '&> i': {
        fontSize: 22,
        color: !match.path.includes('moment') ? '#fff' : 'undefined'
      }
    },
    wrapReactionLove: {
      width: 48,
      height: 48,
      borderRadius: '50%',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      '&:hover': {
        cursor: 'pointer'
      },
      '&> i': {
        fontSize: 22,
        color: 'rgb(254, 44, 85) !important'
      }
    },
    wrapListReaction: {
      display: 'flex',
      flexDirection: 'column',
      marginLeft: 20
    },

    wrapReactionInfo: {
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      justifyContent: 'center',
      marginTop: 10
    }
  }));
  const classes = useStyles();
  const handleCallAPIClickVote = async (
    idReaction: number,
    idPage: string | null
  ) => {
    let response;
    let data = {
      custom_vote_type: EnumEmojiReactType[idReaction],
      page_id: idPage
    };
    if (idReaction < 0) {
      response = await unReactionPostApi(postMoment.id, { page_id: idPage });
      if (response.status === 200) {
      }
    } else {
      response = await reactionPostApi(postMoment.id, data);
      if (response.status === 200) {
        setPostMoment(response.data);
      }
    }
  };

  const debounceClickPost = React.useCallback(
    _.debounce(idReaction => {
      handleCallAPIClickVote(idReaction, roleInteract?.page_owner_id);
    }, 500),
    [roleInteract?.page_owner_id]
  );

  const handleReactPost = async (idReaction: number) => {
    setPostMoment(prev => ({
      ...prev,
      reactions: [
        ...postMoment.reactions.slice(0, 3),

        {
          type: 'love',
          loves_count: postMoment?.viewer_reaction
            ? postMoment?.reactions?.[3]?.loves_count - 1
            : postMoment?.reactions?.[3]?.loves_count + 1
        },
        ...postMoment.reactions.slice(4)
      ],
      viewer_reaction: postMoment?.viewer_reaction ? null : 'love'
    }));
    debounceClickPost(idReaction);
  };

  const handleAction = type => {
    if (type === 'love') {
      if (postMoment?.viewer_reaction) {
        handleReactPost(EnumEmojiReactType.default);
      } else {
        handleReactPost(EnumEmojiReactType.love);
      }
    } else if (type === 'comment') {
      setOpenPreview(true);
      setIsLoadMore(true);
    }
  };

  const renderReaction = (icon, count, type) => {
    return (
      <div className={classes.wrapReactionInfo}>
        <div
          onClick={() => handleAction(type)}
          className={
            type === 'love' && postMoment?.viewer_reaction
              ? classes.wrapReactionLove
              : classes.wrapReaction
          }
          style={{
            backgroundColor: !match.path.includes('moment')
              ? 'rgba(255,255,255,0.1)'
              : 'rgba(0,0,0,0.1)'
          }}
        >
          {icon}
        </div>
        <Typography
          style={{
            fontSize: 12,
            fontWeight: 500,
            color: match.path.includes('moment') ? '#65676b' : '#fff'
          }}
        >
          {shortenLargeNumber(count)}
        </Typography>
      </div>
    );
  };

  return (
    <div className={classes.wrapListReaction}>
      {renderReaction(
        <i
          className={`fa-solid fa-heart ${
            postMoment?.viewer_reaction ? 'fa-beat' : ''
          }`}
        ></i>,
        postMoment?.reactions[3].loves_count,
        'love'
      )}

      {renderReaction(
        <i className="fa-solid fa-comment-dots"></i>,
        postMoment?.replies_total,
        'comment'
      )}

      {renderReaction(
        <i className="fa-solid fa-share"></i>,
        postMoment?.reblogs_count,
        'share'
      )}
    </div>
  );
};

export default SocialMomentReaction;
