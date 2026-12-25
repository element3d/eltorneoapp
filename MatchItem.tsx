import React, { useEffect, useState, useRef } from 'react';
import {
  Image,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import SERVER_BASE_URL from './AppConfig';
import dataManager from './DataManager';
import strings from './Strings';
import Colors from './Colors';
import Icon from 'react-native-vector-icons/FontAwesome5';
import moment from 'moment';
import FAIcon from 'react-native-vector-icons/Fontisto';
import { EGAME_BEATBET, EGAME_CAREER, EGAME_EFOOTBALL, EGAME_ELTORNEO, EGAME_FIREBALL } from './GamepadMenu';
import BBIcon from './assets/bbicon.svg'
import GoalsIcon from './assets/goals.svg';
import GoalsAIcon from './assets/goals_a.svg';
import AssistIcon from './assets/assist.svg';
import CleanSheetIcon from './assets/clean.svg';

import PS5Icon from './assets/ps5.svg'
import PS5BlackIcon from './assets/ps5_black.svg'
import DiamondIcon from './assets/diamond.svg'

export default function MatchItem({ onPress, match, showLeague, onShowMatchPreview, onShowMatchTrailer, showDate = false }) {
  function getTime(ts) {
    const date = new Date(ts);

    // return moment(ts).format('HH:mm')

    // Format the time as "23:30"
    const formattedTime = date.toLocaleTimeString('en-GB', {
      hour: '2-digit',
      minute: '2-digit',
      hour12: false
    });

    return formattedTime;
  }


  function getPoints(p) {
    const sp = getSpecialPoints()

    if (p.status == 0) return '0'
    if (p.status == 1) return match.is_special ? '+' + sp[1] : '+1'
    if (p.status == 2) return match.is_special ? '+' + sp[0] : '+3'
    if (p.status == 3) return match.is_special ? sp[2] : '-1'
    if (p.status == 4) return '-2'
    if (p.status == 5) return match.is_special ? '+' + sp[1] : '+2'
  }

  function isMatchEnded() {
    return match?.team1_score >= 0 && match?.team2_score >= 0
  }

  function hasPredict() {
    const ts = Date.now();
    if (!match.predict || match.predict.status == -1 /*|| (ts > match.date && match.predict.status == 0)*/) return false
    return true
  }

  function hasFireballPredict() {
    if (!match.fireballPredict || match.fireballPredict.status == -2) return false
    return true
  }

  function hasEFootballPredict() {
    if (!match.eFootballPredict || match.eFootballPredict.status == -1) return false
    return true
  }

  function hasCareerPredict() {
    if (!match.careerPredict) return false
    return true
  }

  function hasBet() {
    if (!match.bet || match.bet.status == -1 /*|| (ts > match.date && match.predict.status == 0)*/) return false
    return true
  }

  function isMatchLive() {
    if (match.status == 'PST') return false
    if (isMatchEnded()) return false
    if (match.date < new Date().getTime()) {
      return true
    }
    return false
  }

  function getStatusBorderColor(m) {
    if (m.status == 'ABD' || m.status == 'INT') return "#FF474719"
    return '#34C75918';
  }

  function getStatusBGColor(m) {
    if (m.status == 'ABD' || m.status == 'INT') return Colors.fail
    return Colors.success
  }

  function getStatusText(m) {
    if (m.status == 'HT' || m.status == 'FT' || m.status == "BT" || m.status == 'P' || m.status == 'ABD' || m.status == 'INT') return m.status
    return '  ' + m.elapsed + " '"
  }

  function getLeagueIcon(match) {
    if (match.bet_only) {
      return `https://media.api-sports.io/football/leagues/${match.league_api_id}.png`
    }
    if (Colors.mode == 1 && !match.is_special)
      return `${SERVER_BASE_URL}/data/leagues/${match.league.name}${match.league.country}_colored.png${dataManager.getImageCacheTime()}`

    return `${SERVER_BASE_URL}/data/leagues/${match.league.name}${match.league.country}.png${dataManager.getImageCacheTime()}`

  }

  function getSpecialPoints() {
    return match.special_match_points.split(':')
  }

  function onShowMatchPress() {
    if (onShowMatchPreview) onShowMatchPreview(match)
  }

  function onShowMatchTrailerPress() {
    if (onShowMatchTrailer) onShowMatchTrailer(match)
  }

  function get90BGColor() {
    if (match.is_special) {
      if (dataManager.getSettings().game == EGAME_ELTORNEO) {
        if (match.predict.status == 0)
          return 'black'
      } else {
        // if (match.bet.status == 0)
        return 'black'
      }
      return 'white'
    }
    return Colors.gray800
  }

  function get90TitleColor() {
    if (match.is_special) {
      if (dataManager.getSettings().game == EGAME_ELTORNEO) {
        if (match.predict.status == 0)
          return 'white'
      } else {
        // if (match.bet.status == 0)
        return 'white'
      }
      return 'black'
    }
    return Colors.titleColor
  }

  function getTeam1Opacity() {
    if (!isMatchEnded()) return 1

    if (match.status == 'PEN') {
      if (match.team1_score_pen < match.team2_score_pen) return 0.6
      return 1
    }

    if (match.team1_score < match.team2_score) return 0.6
    return 1
  }

  function getTeam2Opacity() {
    if (!isMatchEnded()) return 1

    if (match.status == 'PEN') {
      if (match.team2_score_pen < match.team1_score_pen) return 0.6
      return 1
    }

    if (match.team2_score < match.team1_score) return 0.6
    return 1
  }

  function renderDate() {
    const currMatchDate = match.date

    return <View style={{
      position: 'absolute',
      top: 8,
      left: 2,
      width: 100,
      height: 20,
    }}>
      <Text style={{
        marginLeft: 10,
        fontSize: 11,
        fontFamily: 'Roboto-Bold',
        color: '#AEAEB2',
      }}>{moment(currMatchDate).format('DD')} {strings[moment(currMatchDate).format('MMM').toLowerCase()]} {moment(currMatchDate).format('YYYY')} </Text>
    </View >
  }

  function getBetString(bet) {
    if (bet == "w1") return "W1"
    if (bet == "w2") return "W2"
    if (bet == "x") return "X"
    if (bet == "x1") return "1X"
    if (bet == "x12") return "12"
    if (bet == "x2") return "2X"
    return ""
  }

  function onPressInternal() {
    if (match.bet) {
      if (!match.bet.amount) match.bet = null;
    }
    onPress()
  }

  function getFireballPredictView() {
    if (match.fireballPredict.status == -1) {
      return <Text style={{
        fontSize: 12,
        fontFamily: 'Roboto-Bold',
        marginLeft: 4,
        color: Colors.fail
      }}>({strings.not_played})</Text>
    }
    if (match.fireballPredict.status == 4) {
      return <Text style={{
        fontSize: 12,
        fontFamily: 'Roboto-Bold',
        marginLeft: 4,
        color: Colors.fail
      }}>({strings.not_scored})</Text>
    }
    if (match.fireballPredict.status == 1) {
      const numGoals = match.fireballPredict.goals;
      return <View style={{ flexDirection: 'row' }}>
        {Array.from({ length: numGoals }).map((_, idx) => (
          <GoalsIcon
            key={idx}
            width={12}
            height={12}
            style={{ marginLeft: 4 }}
          />
        ))}
      </View>
    }
  }

  function getGamepadIcon() {
    const iconSize = 22;
    if (Colors.mode == 1) return <PS5BlackIcon width={iconSize} height={iconSize} />
    return <PS5Icon width={iconSize} height={iconSize} />
  }

  function getEFootballPredictTeamName(eFootballPredict) {
    const teamId = eFootballPredict.team_id;
    if (eFootballPredict.status == 1) {
      return strings.win
    }
    if (eFootballPredict.status == 2) {
      return strings.lost
    }
    if (eFootballPredict.status == 3) {
      return strings.draw
    }
    if (teamId == match.team1.id) return match.team1.shortName
    if (teamId == match.team2.id) return match.team2.shortName
  }

  function getBetName(bet) {
    if (bet == 'w1' || bet == 'w2') return bet.toUpperCase();
    if (bet == 'x1') return "1X";
    if (bet == 'x2') return "2X";
  }

  function getCareerPredictView() {
    const views = []

    if (match.careerPredict.minutes <= 0) {
      views.push(<Text key={'no_goal'} style={{
        fontSize: 12,
        fontFamily: 'Roboto-Bold',
        marginLeft: 4,
        color: Colors.fail
      }}>({strings.not_played})</Text>)
    }
    if (match.careerPredict.minutes >= 45 && (match.careerPredict.player_pos == 'Defender' || match.careerPredict.player_pos == 'Goalkeeper')) {
      views.push(<View key={'minute'} style={{
        marginLeft: 4,
        alignItems: 'center',
        justifyContent: 'center',
      }}>
        <Text style={{
          fontSize: 13,
          color: Colors.success,
          fontFamily: 'Roboto-Bold',
        }}>45'</Text>
      </View>)
    }
    if (match.careerPredict.pen_saved > 0) {
      views.push(<View key={'pen_saved'} style={{
        marginLeft: 4,
        alignItems: 'center',
        justifyContent: 'center',
      }}>
        <Text style={{
          fontSize: 13,
          color: 'gold',
          fontFamily: 'Roboto-Bold',
        }}>PEN</Text>
      </View>)
    }
    if (match.careerPredict.pen_missed > 0) {
      views.push(<View key={'pen_missed'} style={{
        marginLeft: 4,
        alignItems: 'center',
        justifyContent: 'center',
      }}>
        <Text style={{
          fontSize: 13,
          color: Colors.fail,
          fontFamily: 'Roboto-Bold',
        }}>PEN</Text>
      </View>)
    }
    // if (match.careerPredict.goals == 0) {
    //   views.push(<Text style={{
    //     fontSize: 12,
    //     fontWeight: 'bold',
    //     marginLeft: 4,
    //     color: Colors.fail
    //   }}>({strings.not_scored})</Text>)
    // }
    if (match.careerPredict.goals > 0) {
      const numGoals = match.careerPredict.goals;
      views.push(<View key={'goals'} style={{ flexDirection: 'row' }}>
        {Array.from({ length: numGoals }).map((_, idx) => (
          <GoalsIcon
            key={`goal_${idx}`}
            width={12}
            height={12}
            style={{ marginLeft: 4 }}
          />
        ))}
      </View>)
    }
    if (match.careerPredict.goals_a > 0) {
      const numGoals = match.careerPredict.goals_a;
      views.push(<View key={'goals_a'} style={{ flexDirection: 'row' }}>
        {Array.from({ length: numGoals }).map((_, idx) => (
          <GoalsAIcon
            key={`goal_a_${idx}`}
            width={12}
            height={12}
            style={{ marginLeft: 4 }}
          />
        ))}
      </View>)
    }
    if (match.careerPredict.assists > 0) {
      const numAssists = match.careerPredict.assists;
      views.push(<View key={'assists'} style={{ flexDirection: 'row' }}>
        {Array.from({ length: numAssists }).map((_, idx) => (
          <AssistIcon
            key={`assist_${idx}`}
            width={18}
            height={18}
            style={{ marginLeft: 4, marginRight: -3 }}
          />
        ))}
      </View>)
    }
    if (match.careerPredict.minutes > 0 && match.careerPredict.goals_a <= 0 && (match.careerPredict.player_pos == 'Defender' || match.careerPredict.player_pos == 'Goalkeeper')) {
      views.push(<View key={'clean_sheet'} style={{ flexDirection: 'row' }}>
        <CleanSheetIcon
          width={18}
          height={18}
          style={{ marginLeft: 4 }}
        />
      </View>)
    }
    if (match.careerPredict.yellow_cards > 0) {
      const numCards = match.careerPredict.yellow_cards;
      views.push(<View key={'yellow_cards'} style={{ flexDirection: 'row' }}>
        {Array.from({ length: numCards }).map((_, idx) => (
          <View key={`yellow_${idx}`} style={{
            width: 9,
            height: 12,
            borderRadius: 3,
            marginLeft: 4,
            // marginRight: 3,
            backgroundColor: 'gold'
          }} />
        ))}
      </View>)
    }
    if (match.careerPredict.red_cards > 0) {
      const numCards = match.careerPredict.red_cards;
      views.push(<View key={'red_cards'} style={{ flexDirection: 'row' }}>
        {Array.from({ length: numCards }).map((_, idx) => (
          <View key={`red_${idx}`} style={{
            width: 9,
            height: 12,
            borderRadius: 3,
            marginLeft: 4,
            // marginRight: 3,
            backgroundColor: Colors.fail
          }} />
        ))}
      </View>)
    }

    return <View style={{
      flexDirection: 'row',
      alignItems: "center",
      justifyContent: 'center'
    }}>{views}</View>
  }

  function showOfficialPrediction() {
    if (hasPredict()) return false;
    return match.officialPrediction && (match.officialPrediction.status == 'won' || match.officialPrediction.status == 'lost')
  }

  function getEFootballPoints(p) {
    let sign = '';
    if (p.points > 0) sign = '+';
    return `${sign}${p.points}`
  }

  return (
    <TouchableOpacity onPress={onPressInternal} activeOpacity={.8} style={{
      width: '100%',
      // flex: 1,
      overflow: 'hidden',
      // minHeight: 64,
      marginBottom: 10
    }}>
      <View style={{
        // borderWidth: match.is_special ? 1 : 0,
        borderColor: 'gold',
        borderRadius: 12,
        backgroundColor: Colors.gray800,
        alignItems: 'center',
        justifyContent: 'center',
        // paddingTop: 10,
        // paddingBottom: 10,
        minHeight: 64,
        overflow: 'hidden'
      }}>
        {match.is_special ? <Image src={`${SERVER_BASE_URL}/data/special/${match.special_match_title}.png${dataManager.getImageCacheTime()}`} style={{
          width: '100%',
          height: '100%',
          // flex: 1,
          position: 'absolute',
          top: 0,
        }}></Image> : null}

        {hasPredict() || hasBet() || hasFireballPredict() || hasEFootballPredict() || match.officialPrediction ? <View style={{
          height: showLeague || match.is_special ? 0 : 20
        }}></View> : null}

        {showLeague ? <View style={{
          marginTop: 5,
          marginBottom: 4,
          alignItems: 'center',
          justifyContent: 'center'
        }}>
          <View style={{
            alignItems: 'center',
            flexDirection: 'row'
          }}>
            <Image src={getLeagueIcon(match)} style={{
              width: 20,
              height: 20,
              objectFit: 'contain',
              marginRight: 6
            }} />
            <Text style={{
              fontSize: 14,
              color: match.is_special ? 'white' : Colors.titleColor,
              fontFamily: 'Roboto-Bold',
            }}>{match.league.name}</Text>
            <Text style={{
              color: '#AEAEB2',
              fontSize: 14,
              marginLeft: 5,
              // lineHeight: 10,
              fontFamily: 'Roboto-Bold',
            }}>{dataManager.getWeekTitleShort({ week: match.week, type: match.week_type })}</Text>
            <Text style={{
              color: '#AEAEB2',
              fontSize: 14,
              marginLeft: 5,
              // lineHeight: 10,
              fontFamily: 'Roboto-Bold',
            }}>{dataManager.getSettings().season == match.season ? "" : match.season}</Text>
          </View>

          {/* <Text style={{
            color: '#AEAEB2',
            fontSize: 10,
            lineHeight: 10,
            fontFamily: 'Roboto-Bold',
          }}>{dataManager.getWeekTitle({ week: match.week, type: match.week_type })}</Text> */}
        </View> : null}

        {match.is_special && !showLeague ? <View style={{
          alignItems: 'center',
          justifyContent: 'center',
          paddingTop: 2,
          // backgroundColor: 'red',
        }}>
          <Text style={{
            fontSize: 14,
            color: match.is_special ? 'white' : Colors.titleColor,
            fontFamily: 'Roboto-Bold',
            marginBottom: 4,
          }}>{match.special_match_tr_title}</Text>
          {/* <Text style={{
            color: '#AEAEB2',
            fontSize: 10,
            lineHeight: 10,
            marginBottom: 2,
            fontFamily: 'Roboto-Bold',
          }}>{strings.at} {match.special_match_stadium}</Text> */}
        </View> : null}

        <View style={{
          // flex: 1,
          width: "100%",
          maxHeight: 50,
          // backgroundColor: 'red',
          overflow: 'hidden',
          justifyContent: 'center',
          flexDirection: 'row',
          alignItems: 'center',
        }}>
          <View style={{
            width: '40%',
            flexDirection: 'row',
            alignItems: 'center',
            justifyContent: 'flex-end',
            // justifyContent: 'center'
          }}>
            <Text style={{
              textAlign: 'center',
              // overflow: 'hidden',
              marginRight: 8,
              fontSize: match.team1.shortName.length > 10 ? 12 : 12,
              opacity: getTeam1Opacity(),
              // fontWeight: 'bold',
              color: match.is_special ? 'white' : Colors.titleColor,
              fontFamily: 'OpenSans-ExtraBold'
            }}>{match.team1.shortName}</Text>
            {!match.bet_only ? <Image src={`${SERVER_BASE_URL}/data/teams/150x150/${match.team1.name.replace(/ö/g, 'o')}.png${dataManager.getImageCacheTime()}`} style={{
              width: 36,
              height: 36,
              objectFit: 'contain'
            }} /> :
              <Image src={`https://media.api-sports.io/football/teams/${match.team1.apiId}.png`} style={{
                width: 36,
                height: 36,
                objectFit: 'contain'
              }} />}
          </View>
          {!isMatchEnded() ?
            <View style={{
              // width: '10%',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              height: '100%',
              marginLeft: 10,
              marginRight: 10

            }}>
              {match.team1_score < 0 || match.team2_score < 0 ?
                <View>
                  {isMatchLive() ? <View style={{
                    alignItems: 'center',
                    // marginBottom: 5,
                    justifyContent: 'center'
                  }}>
                    <View style={{
                      paddingLeft: 6,
                      paddingRight: 6,
                      borderRadius: 6,
                      borderWidth: match.is_special ? 1 : 0,
                      backgroundColor: getStatusBorderColor(match),
                      borderColor: getStatusBGColor(match),
                    }}>
                      <Text style={{
                        fontFamily: 'OpenSans-Bold',
                        fontSize: 10,
                        color: getStatusBGColor(match)
                        // color: '#ff7539'
                      }}>{getStatusText(match)}</Text>
                    </View>
                    <Text style={{
                      fontSize: 18,
                      fontFamily: 'OpenSans-Bold',
                      color: match.is_special ? 'white' : Colors.titleColor,
                    }}>{match.team1_score_live} : {match.team2_score_live}</Text>
                  </View> : null}
                  {match.status != 'PST' && !isMatchLive() ? <View style={{
                    alignItems: 'center',
                    justifyContent: 'center',
                    backgroundColor: '#34C75918',
                    borderColor: '#34C759',
                    borderWidth: match.is_special ? 1 : 0,
                    // padding: 4,
                    paddingLeft: 8,
                    paddingRight: 8,
                    height: 24,
                    borderRadius: 12
                  }}>
                    <Text style={{
                      fontFamily: 'OpenSans-Bold',
                      fontSize: 12,
                      color: '#00C566'
                      // color: '#ff7539'
                    }}>{getTime(match.date)}</Text>
                  </View> : !isMatchLive() ? <View style={{
                    alignItems: 'center',
                    justifyContent: 'center',
                    backgroundColor: '#FF474719',
                    // padding: 4,
                    paddingLeft: 8,
                    paddingRight: 8,
                    height: 30,
                    borderRadius: 12
                  }}>
                    <Text style={{
                      fontFamily: 'OpenSans-Bold',
                      fontSize: 12,
                      color: '#FF4747'
                      // color: '#ff7539'
                    }}>{'PST'}</Text>
                  </View> : null}
                </View> :
                <Text style={{
                  fontSize: 20,
                  fontFamily: 'OpenSans-Bold',
                  color: Colors.titleColor
                }}>{match.team1_score} : {match.team2_score}</Text>
              }
            </View> :
            <Text style={{
              marginLeft: 12,
              marginRight: 12,
              fontSize: 20,
              fontFamily: 'OpenSans-Bold',
              color: match.is_special ? 'white' : Colors.titleColor
            }}>
              {match.team1_score} : {match.team2_score}
            </Text>
          }

          <View style={{
            width: '40%',
            flexDirection: 'row',

            alignItems: 'center',
            justifyContent: 'flex-start'
          }}>
            {!match.bet_only ? <Image src={`${SERVER_BASE_URL}/data/teams/150x150/${match.team2.name.replace(/ö/g, 'o')}.png${dataManager.getImageCacheTime()}`} style={{
              width: 36,
              height: 36,
              objectFit: 'contain'
            }} /> :
              <Image src={`https://media.api-sports.io/football/teams/${match.team2.apiId}.png`} style={{
                width: 36,
                height: 36,
                objectFit: 'contain'
              }} />}
            <Text style={{
              textAlign: 'center',
              // overflow: 'hidden',
              marginLeft: 8,
              fontSize: match.team2.shortName.length > 10 ? 12 : 12,
              opacity: getTeam2Opacity(),
              color: match.is_special ? 'white' : Colors.titleColor,
              fontFamily: 'OpenSans-ExtraBold'
            }}>{match.team2.shortName}</Text>
          </View>
        </View>

        {hasBet() ? <View style={{
          width: '100%',
          height: 30,
          alignItems: 'center',
          justifyContent: 'center',
          // backgroundColor: 'blue'
        }}>
          <View style={{
            // borderWidth: 1,
            backgroundColor: match.is_special ? 'white' : Colors.predictBGColor,
            // borderColor: match.is_special ? 'gold' : getBorderColor(match.predict),
            alignItems: 'center',
            // borderWidth: match.is_special ? 1 : 0,
            justifyContent: 'center',
            borderRadius: 12,
            paddingLeft: 10,
            paddingRight: match.playOff ? 2 : 10,
            flexDirection: 'row',
            height: 20,
            // marginTop: 2
          }}>
            <Text style={{
              fontSize: 12,
              // marginBottom: 2,
              color: match.is_special ? 'black' : Colors.titleColor,
              fontFamily: 'Roboto-Bold',
              // fontFamily: 'NotoSansArmenian-Bold'
            }}>{strings.bet} {getBetString(match.bet.bet)}</Text>
            <Text style={{
              fontSize: 12,
              // marginBottom: 2,
              color: '#AEAEB2',
              fontFamily: 'Roboto-Bold',
              // fontFamily: 'NotoSansArmenian-Bold'
            }}>({match.bet.odd.toFixed(2)})</Text>
            <Text style={{
              fontSize: 12,
              marginLeft: 10,
              // marginBottom: 2,
              color: dataManager.getBetStatusColor(match.bet, match.is_special),
              fontFamily: 'Roboto-Bold',
              // fontFamily: 'NotoSansArmenian-Bold'
            }}>{dataManager.getBetStatusValue(match.bet, match.is_special)}</Text>

            {match.playOff ? <View style={{
              width: 18,
              height: 18,
              backgroundColor: get90BGColor(),
              borderRadius: 9,
              marginLeft: 6,
              alignItems: 'center',
              justifyContent: 'center'
            }}>
              <Text style={{
                fontSize: 12,
                fontWeight: 900,
                color: get90TitleColor()
              }}>90</Text>
            </View> : null}
          </View>
        </View> : null}

        {match.officialPrediction && !hasPredict() ? <View style={{
          height: 24,
          alignItems: 'center',
          // backgroundColor: 'red',
          flexDirection: 'row',
        }}>
          <View style={{
            height: 20,
            alignItems: 'center',
            justifyContent: 'center',
            backgroundColor: Colors.predictBGColor,
            flexDirection: 'row',
            paddingHorizontal: 12,
            paddingRight: 10,
            borderRadius: 20,
            marginTop: 2,
            borderColor: Colors.success
          }}>
            <Text style={{
              color: Colors.titleColor,
              fontFamily: 'Roboto-Bold',
            }}>{strings.prediction}</Text>
            <Text style={{
              marginLeft: 6,
              color: Colors.titleColor,
              fontFamily: 'Roboto-Bold',
            }}>{getBetName(match.officialPrediction.bet)}</Text>
            <Text style={{
              fontFamily: 'Roboto-Bold',
              color: '#AEAEB2',
            }}>({match.officialPrediction.odd.toFixed(2)})</Text>
            <View style={{
              alignItems: 'center',
              justifyContent: 'center',
              flexDirection: 'row',
              marginLeft: 10,
            }}>
             
              {match.officialPrediction.amount == 1 ? 
              <DiamondIcon width={16} height={16} /> : 
              <View style={{
                flexDirection: 'row'
              }}>
                <DiamondIcon width={16} height={16} />
                <DiamondIcon width={16} height={16} style={{
                  marginLeft: 4
                }}/>
              </View>}
              
            </View>
          </View>
        </View> : null}

        {hasPredict() ? <View style={{
          width: '100%',
          height: 24,
          alignItems: 'center',
          justifyContent: 'center',
          // backgroundColor: 'blue'
        }}>
          <View style={{
            // borderWidth: 1,
            backgroundColor: dataManager.getPredictBgColor(match.predict, match.is_special),
            // borderColor: match.is_special ? 'gold' : getBorderColor(match.predict),
            alignItems: 'center',
            // borderWidth: match.is_special ? 1 : 0,
            justifyContent: 'center',
            borderRadius: 12,
            paddingLeft: 10,
            paddingRight: match.playOff ? 2 : 10,
            flexDirection: 'row',
            height: 20,
            marginTop: 2
          }}>
            <Text style={{
              fontSize: 12,
              // marginBottom: 2,
              color: dataManager.getPredictBorderColor(match.predict, match.is_special),
              fontFamily: 'Roboto-Bold',
              // fontFamily: 'NotoSansArmenian-Bold'
            }}>{dataManager.getPredictTitle(match.predict)}{dataManager.getPredictValue(match.predict)}</Text>

            {match.playOff ? <View style={{
              width: 18,
              height: 18,
              backgroundColor: get90BGColor(),
              borderRadius: 9,
              marginLeft: 6,
              alignItems: 'center',
              justifyContent: 'center'
            }}>
              <Text style={{
                fontSize: 12,
                fontWeight: 900,
                color: get90TitleColor()
              }}>90</Text>
            </View> : null}
          </View>
        </View> : null}

        {hasFireballPredict() ? <View style={{
          width: '100%',
          height: 30,
          flexDirection: 'row',
          alignItems: 'center',
          justifyContent: 'center',
          // backgroundColor: 'blue'
        }}>
          {match.fireballPredict.team_id == match.team1.id ? <View style={{
            width: 6,
            height: 6,
            borderRadius: 5,
            marginRight: 6,
            backgroundColor: Colors.primary
          }}></View> : null}
          <View style={{
            // borderWidth: 1,
            backgroundColor: dataManager.getFireballPredictBgColor(match.fireballPredict, match.is_special),
            // borderColor: match.is_special ? 'gold' : getBorderColor(match.predict),
            alignItems: 'center',
            // borderWidth: match.is_special ? 1 : 0,
            justifyContent: 'center',
            borderRadius: 12,
            paddingLeft: 10,
            paddingRight: 10,
            flexDirection: 'row',
            height: 20,
            // marginTop: 2
          }}>
            <Text style={{
              fontSize: 12,
              // marginBottom: 2,
              color: match.is_special ? 'black' : Colors.titleColor,
              fontFamily: 'Roboto-Bold',
              // fontFamily: 'NotoSansArmenian-Bold'
            }}>{match.fireballPredict.player_name}</Text>
            {match.fireballPredict.status != 0 ? getFireballPredictView() : null}
          </View>
          {match.fireballPredict.team_id == match.team2.id ? <View style={{
            width: 6,
            height: 6,
            borderRadius: 5,
            marginLeft: 6,
            backgroundColor: Colors.primary
          }}></View> : null}
        </View> : null}

        {hasCareerPredict() ? <View style={{
          width: '100%',
          height: 30,
          alignItems: 'center',
          justifyContent: 'center',
          flexDirection: 'row'
        }}>
          {match.careerPredict.team_id == match.team1.id ? <View style={{
            width: 6,
            height: 6,
            marginRight: 6,
            borderRadius: 10,
            backgroundColor: Colors.primary
          }}></View> : null}
          <View style={{
            // borderWidth: 1,
            backgroundColor: dataManager.getFireballPredictBgColor(match.careerPredict, match.is_special),
            // borderColor: match.is_special ? 'gold' : getBorderColor(match.predict),
            alignItems: 'center',
            // borderWidth: match.is_special ? 1 : 0,
            justifyContent: 'center',
            borderRadius: 12,
            paddingLeft: 10,
            paddingRight: 10,
            flexDirection: 'row',
            height: 20,
            // marginTop: 2
          }}>
            <Text style={{
              fontSize: 12,
              marginBottom: 1,
              color: match.is_special ? 'black' : Colors.titleColor,
              fontFamily: 'Roboto-Bold',
              // fontFamily: 'NotoSansArmenian-Bold'
            }}>{match.careerPredict.player_name} ({dataManager.getPlayerPosShort(match.careerPredict.player_pos)})</Text>
            {getCareerPredictView()}
          </View>
          {match.careerPredict.team_id == match.team2.id ? <View style={{
            width: 6,
            height: 6,
            marginLeft: 6,
            borderRadius: 10,
            backgroundColor: Colors.primary
          }}></View> : null}
        </View> : null}

        {hasEFootballPredict() ? <View style={{
          width: '100%',
          height: 30,
          flexDirection: 'row',
          alignItems: 'center',
          justifyContent: 'center',
          // backgroundColor: 'blue'
        }}>
          <View style={{
            width: 20,
            // height: 6,
            // borderRadius: 5,
            marginRight: 12,
            // backgroundColor: Colors.primary
          }}>
            {match.eFootballPredict.team_id == match.team1.id ? getGamepadIcon() : null}
          </View>
          <View style={{
            // borderWidth: 1,
            backgroundColor: dataManager.getEFootballPredictBgColor(match.eFootballPredict, match.is_special),
            // borderColor: match.is_special ? 'gold' : getBorderColor(match.predict),
            alignItems: 'center',
            // borderWidth: match.is_special ? 1 : 0,
            justifyContent: 'center',
            borderRadius: 12,
            paddingLeft: 15,
            paddingRight: 15,
            flexDirection: 'row',
            height: 20,
            // marginTop: 2
          }}>
            <Text style={{
              fontSize: 12,
              // marginBottom: 2,
              color: dataManager.getEFootballPredictBorderColor(match.eFootballPredict, match.is_special),
              fontFamily: 'Roboto-Bold',
              // fontFamily: 'NotoSansArmenian-Bold'
            }}>{getEFootballPredictTeamName(match.eFootballPredict)}</Text>
            {/* {match.eFootballPredict.status != 0 ? getFireballPredictView() : null} */}
          </View>
          <View style={{
            width: 20,
            // height: 6,
            // borderRadius: 5,
            marginLeft: 12,
            // backgroundColor: Colors.primary
          }}>
            {match.eFootballPredict.team_id == match.team2.id ? getGamepadIcon() : null}
          </View>
        </View> : null}

        {(showLeague || hasPredict() || match.officialPrediction)
          && (dataManager.getSettings().game != EGAME_BEATBET && dataManager.getSettings().game != EGAME_FIREBALL && !hasCareerPredict() && dataManager.getSettings().game != EGAME_EFOOTBALL/* && dataManager.getSettings().game != EGAME_CAREER*/) ? <View style={{
            height: 5
          }}></View> : null}
        {showLeague && !match.is_special && !hasPredict() && !match.officialPrediction && !hasBet() && !hasFireballPredict() && !hasCareerPredict() && !hasEFootballPredict() ? <View style={{
          height: 16
        }}></View> : null}
        {showLeague && match.is_special && !hasPredict() && !hasBet() && !hasFireballPredict() && !hasCareerPredict() && !hasEFootballPredict() ? <View style={{
          height: 16
        }}></View> : null}

        {dataManager.getSettings().game == EGAME_FIREBALL && match.is_special && !showLeague && !hasFireballPredict() ? <View style={{
          height: 28,
          // alignItems: 'center',
          justifyContent: 'center',
          flexDirection: 'row',
          paddingTop: 2,
        }}>
          <View style={{
            width: 20,
            height: 20,
            marginHorizontal: 5,
            borderRadius: 10,
            alignItems: 'center',
            justifyContent: 'center',
            backgroundColor: 'gold'
          }}>
            <Text style={{
              fontSize: 10,
              lineHeight: 14,
              fontFamily: 'Poppins-Bold',
              color: 'black'
            }}>+8</Text>
          </View>
          <View style={{
            width: 20,
            height: 20,
            marginHorizontal: 5,
            borderRadius: 10,
            alignItems: 'center',
            justifyContent: 'center',
            borderColor: '#00C566',
            borderWidth: 1,
            backgroundColor: '#34C75955'
          }}>
            <Text style={{
              fontSize: 10,
              lineHeight: 14,
              fontFamily: 'Poppins-Bold',
              color: '#00C566'
            }}>+5</Text>
          </View>
          <View style={{
            width: 20,
            height: 20,
            marginHorizontal: 5,
            borderRadius: 10,
            alignItems: 'center',
            justifyContent: 'center',
            borderColor: '#00C566',
            borderWidth: 1,
            backgroundColor: '#34C75955'
          }}>
            <Text style={{
              fontSize: 10,
              lineHeight: 14,
              fontFamily: 'Poppins-Bold',
              color: '#00C566'
            }}>+4</Text>
          </View>
          <View style={{
            width: 20,
            height: 20,
            marginHorizontal: 5,
            borderRadius: 10,
            alignItems: 'center',
            justifyContent: 'center',
            borderWidth: 1,
            borderColor: '#FF4747',
            backgroundColor: '#FF474755'
          }}>
            <Text style={{
              fontSize: 10,
              lineHeight: 14,
              fontFamily: 'Poppins-Bold',
              color: '#FF4747'
            }}>0</Text>
          </View>
        </View> : null}

        {dataManager.getSettings().game == EGAME_ELTORNEO && match.is_special && !showLeague && !hasPredict() ? <View style={{
          height: 28,
          // alignItems: 'center',
          justifyContent: 'center',
          flexDirection: 'row',
          paddingTop: 2,
        }}>
          <View style={{
            width: 20,
            height: 20,
            marginHorizontal: 5,
            borderRadius: 10,
            alignItems: 'center',
            justifyContent: 'center',
            backgroundColor: 'gold'
          }}>
            <Text style={{
              fontSize: 10,
              lineHeight: 14,
              fontFamily: 'Poppins-Bold',
              color: 'black'
            }}>+{getSpecialPoints()[0]}</Text>
          </View>
          <View style={{
            width: 20,
            height: 20,
            marginHorizontal: 5,
            borderRadius: 10,
            alignItems: 'center',
            justifyContent: 'center',
            borderColor: '#00C566',
            borderWidth: 1,
            backgroundColor: '#34C75955'
          }}>
            <Text style={{
              fontSize: 10,
              lineHeight: 14,
              fontFamily: 'Poppins-Bold',
              color: '#00C566'
            }}>+{getSpecialPoints()[1]}</Text>
          </View>
          <View style={{
            width: 20,
            height: 20,
            marginHorizontal: 5,
            borderRadius: 10,
            alignItems: 'center',
            justifyContent: 'center',
            borderColor: '#00C566',
            borderWidth: 1,
            backgroundColor: '#34C75955'
          }}>
            <Text style={{
              fontSize: 10,
              lineHeight: 14,
              fontFamily: 'Poppins-Bold',
              color: '#00C566'
            }}>+{getSpecialPoints()[1]}</Text>
          </View>
          <View style={{
            width: 20,
            height: 20,
            marginHorizontal: 5,
            borderRadius: 10,
            alignItems: 'center',
            justifyContent: 'center',
            borderWidth: 1,
            borderColor: '#FF4747',
            backgroundColor: '#FF474755'
          }}>
            <Text style={{
              fontSize: 10,
              lineHeight: 14,
              fontFamily: 'Poppins-Bold',
              color: '#FF4747'
            }}>{getSpecialPoints()[2]}</Text>
          </View>
        </View> : null}

        {dataManager.getSettings().game == EGAME_BEATBET && match.is_special && !showLeague && !hasBet() ? <View style={{
          height: 28,
          justifyContent: 'center',
          flexDirection: 'row',
          paddingTop: 4,
        }}>
          <View style={{
            backgroundColor: 'white',
            flexDirection: 'row',
            height: 18,
            paddingLeft: 16,
            paddingRight: 24,
            borderRadius: 11,
            alignItems: 'center',
            justifyContent: 'center'
          }}>
            <Text style={{
              color: 'black',
              // height: 18,
              fontSize: 13,

              lineHeight: 16,
              // backgroundColor: 'red',
              // fontWeight: '800',
              fontFamily: "OpenSans-Bold",
              textAlign: 'center',
              // marginBottom: 2,
              marginRight: 4
            }}>Superbet</Text>
            <BBIcon width={26} height={28} style={{
              position: 'absolute',
              right: 2
            }} />
          </View>
        </View> : null}

        {dataManager.getSettings().game == EGAME_CAREER && match.is_special && !showLeague && !hasCareerPredict() ? <View style={{
          height: 18,
        }}></View> : null}
      </View>
      {showDate ? renderDate() : null}

      {showOfficialPrediction() ? <View style={{
        position: 'absolute',
        top: 6,
        right: 6,
        borderRadius: 4,
        paddingLeft: 5,
        paddingRight: 5,
        backgroundColor: dataManager.getOfficialPredictionBGColor(match.officialPrediction)
      }}>
        <Text style={{
          fontFamily: 'Roboto-Bold',
          fontSize: 11,
          color: dataManager.getOfficialPredictionColor(match.officialPrediction)
        }}>{match.officialPrediction.status == 'won' ? strings.won1 : strings.lost1}</Text>
      </View> : null}

      {hasPredict() && match.predict.status > 0 ? <View style={{
        position: 'absolute',
        top: 6,
        right: 6,
        borderRadius: 4,
        paddingLeft: 5,
        paddingRight: 5,
        // borderWidth: match.is_special ? 1 : 0,
        // borderColor: match.is_special ? 'gold' : getBorderColor(match.predict),
        backgroundColor: dataManager.getPredictBgColor(match.predict, match.is_special)
      }}>
        <Text style={{
          fontFamily: 'Roboto-Bold',
          fontSize: 10,
          color: dataManager.getPredictBorderColor(match.predict, match.is_special)
        }}>{strings.points}: {getPoints(match.predict)}</Text>
      </View> : null}

      {hasEFootballPredict() && match.eFootballPredict.status > 0 ? <View style={{
        position: 'absolute',
        top: 6,
        right: 6,
        borderRadius: 4,
        paddingLeft: 5,
        paddingRight: 5,
        // borderWidth: match.is_special ? 1 : 0,
        // borderColor: match.is_special ? 'gold' : getBorderColor(match.predict),
        backgroundColor: dataManager.getEFootballPredictBgColor(match.eFootballPredict, match.is_special)
      }}>
        <Text style={{
          fontFamily: 'Roboto-Bold',
          fontSize: 10,
          color: dataManager.getEFootballPredictBorderColor(match.eFootballPredict, match.is_special)
        }}>{strings.points}: {getEFootballPoints(match.eFootballPredict)}</Text>
      </View> : null}

      {hasFireballPredict() && match.fireballPredict.status != 0 ? <View style={{
        position: 'absolute',
        top: 6,
        right: 6,
        borderRadius: 4,
        paddingLeft: 5,
        paddingRight: 5,
        // borderWidth: match.is_special ? 1 : 0,
        // borderColor: match.is_special ? 'gold' : getBorderColor(match.predict),
        backgroundColor: dataManager.getFireballPointsBgColor(match.fireballPredict, match.is_special)
      }}>
        <Text style={{
          fontFamily: 'Roboto-Bold',
          fontSize: 10,
          color: dataManager.getFireballPredictBorderColor(match.fireballPredict, match.is_special)
        }}>{strings.points}: {dataManager.getFireballPoints(match.fireballPredict, match.is_special)}</Text>
      </View> : null}

      {hasCareerPredict() ? <View style={{
        position: 'absolute',
        top: 6,
        right: 6,
        borderRadius: 4,
        paddingLeft: 5,
        paddingRight: 5,
        // borderWidth: match.is_special ? 1 : 0,
        // borderColor: match.is_special ? 'gold' : getBorderColor(match.predict),
        backgroundColor: dataManager.getCareerPointsBgColor(match.careerPredict, match.is_special)
      }}>
        <Text style={{
          fontFamily: 'Roboto-Bold',
          fontSize: 10,
          color: dataManager.getCareerPredictBorderColor(match.careerPredict, match.is_special)
        }}>{strings.points}: {match.careerPredict.points}</Text>
      </View> : null}

      {match.teaser ? <TouchableOpacity onPress={onShowMatchTrailerPress} style={{
        width: 26,
        height: 26,
        borderRadius: 13,
        backgroundColor: '#FACC15',// 'white',
        position: 'absolute',
        bottom: 5,
        left: match.preview ? 5 : '',
        right: !match.preview ? 5 : '',
        alignItems: 'center',
        justifyContent: 'center',
        flexDirection: 'row',
      }}>
        <FAIcon name='film' color={'black'} size={14} />
      </TouchableOpacity> : null}

      {match.preview ? <TouchableOpacity onPress={onShowMatchPress} style={{
        width: 26,
        height: 26,
        borderRadius: 13,
        backgroundColor: '#FF2882',// 'white',
        position: 'absolute',
        bottom: 5,
        right: 5,
        alignItems: 'center',
        justifyContent: 'center',
        flexDirection: 'row',
      }}>
        <Icon name='video' color={'white'} size={12} />
      </TouchableOpacity> : null}
    </TouchableOpacity>
  )
}