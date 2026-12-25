import React from 'react';
import { Image } from 'react-native';

const legendIcon = require('./assets/icons/legend/legend.png');
const LegendIcon = React.memo(function LegendIcon({ size = 26 }) {
    return (
        <Image
            source={legendIcon}
            style={{ width: size, height: size }}
            resizeMode="contain"
            fadeDuration={0}
        />
    );
});

const proIcon = require('./assets/icons/pro/pro.png');
const ProIcon = React.memo(function ProIcon({ size = 26 }) {
    return (
        <Image
            source={proIcon}
            style={{ width: size, height: size }}
            resizeMode="contain"
            fadeDuration={0}
        />
    );
});

const amateurIcon = require('./assets/icons/amateur/amateur.png');
const AmateurIcon = React.memo(function AmateurIcon({ size = 26 }) {
    return (
        <Image
            source={amateurIcon}
            style={{ width: size, height: size }}
            resizeMode="contain"
            fadeDuration={0}
        />
    );
});

const regularIcon = require('./assets/icons/regular/regular.png');
const RegularIcon = React.memo(function RegularIcon({ size = 26 }) {
    return (
        <Image
            source={regularIcon}
            style={{ width: size, height: size }}
            resizeMode="contain"
            fadeDuration={0}
        />
    );
});

const superstarIcon = require('./assets/icons/superstar/superstar.png');
const SuperstarIcon = React.memo(function SuperstarIcon({ size = 26 }) {
    return (
        <Image
            source={superstarIcon}
            style={{ width: size, height: size }}
            resizeMode="contain"
            fadeDuration={0}
        />
    );
});


export { LegendIcon, ProIcon, AmateurIcon, RegularIcon, SuperstarIcon }