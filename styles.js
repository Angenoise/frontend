import { StyleSheet, Platform } from 'react-native';

const COLOR = {
    PRIMARY: '#3A86FF',
    BG_DESK: '#F0F8FF',
    BG_PAPER: '#FFFFFF',
    TEXT_INK: '#1D3557',
    TEXT_MUTED: '#8D99AE',
    LINE_COLOR: '#DDE6ED',
    ERROR: '#D32F2F',
};

const SPACING = {
    XS: 4,
    S: 8,
    M: 16,
    L: 24,
    XL: 32,
    XXL: 40,
};

const BORDER = {
    RADIUS_S: 4,
    RADIUS_L: 8,
    WIDTH: 1,
    WIDTH_FOCUS: 2,
};

const SHADOW = {
    PAPER_SHADOW: {
        ...Platform.select({
            ios: {
                shadowColor: '#000000',
                shadowOffset: { width: 0, height: 2 },
                shadowOpacity: 0.1,
                shadowRadius: 4,
            },
            android: {
                elevation: 3,
            },
        }),
    },
};

const FONT = {
    H1: {
        fontSize: 28,
        fontWeight: '700',
        letterSpacing: 0.5,
    },
    BODY_STRONG: {
        fontSize: 16,
        fontWeight: '700',
        lineHeight: 22,
    },
    BODY: {
        fontSize: 16,
        lineHeight: 26,
    },
    LABEL: {
        fontSize: 15,
        fontWeight: '600',
    },
};

const _paperBase = {
    backgroundColor: COLOR.BG_PAPER,
    borderRadius: BORDER.RADIUS_S,
    borderWidth: BORDER.WIDTH,
    borderColor: COLOR.LINE_COLOR,
    width: '100%',
    maxWidth: 550,
    ...SHADOW.PAPER_SHADOW,
};

const _buttonBase = {
    paddingVertical: SPACING.M,
    borderRadius: BORDER.RADIUS_S,
    alignItems: 'center',
    justifyContent: 'center',
    width: '100%',
};

export const Tokens = {
    COLOR,
    SPACING,
    BORDER,
};

const styles = StyleSheet.create({
    mainContainer: {
        flex: 1,
        backgroundColor: COLOR.BG_DESK,
        padding: SPACING.L,
        justifyContent: 'center',
        alignItems: 'center',
    },

    screenContainer: {
        flex: 1,
        backgroundColor: COLOR.BG_DESK,
    },

    contentWrapperCenter: {
        flexGrow: 1,
        justifyContent: 'center',
        alignItems: 'center',
        paddingVertical: SPACING.XXL,
    },

    maxWidthContainer: {
        width: '100%',
        maxWidth: 550,
    },

    title: {
        ...FONT.H1,
        color: COLOR.TEXT_INK,
        textAlign: 'center',
        marginBottom: SPACING.L,
    },

    homepageText: {
        ...FONT.BODY,
        color: COLOR.TEXT_MUTED,
        textAlign: 'center',
        marginBottom: SPACING.XL,
    },

    card: { ..._paperBase, padding: SPACING.L, marginBottom: SPACING.L },
    formCard: { ..._paperBase, padding: SPACING.L, marginBottom: SPACING.L },
    reviewCard: { ..._paperBase, padding: SPACING.L, marginBottom: SPACING.L },
    userCard: { ..._paperBase, padding: SPACING.M, marginBottom: SPACING.M },

    inputContainer: {
        marginBottom: SPACING.M,
    },

    label: {
        ...FONT.LABEL,
        color: COLOR.TEXT_MUTED,
        marginBottom: SPACING.S,
    },

    input: {
        height: 44,
        borderWidth: 0,
        borderBottomWidth: BORDER.WIDTH,
        borderBottomColor: COLOR.LINE_COLOR,
        paddingHorizontal: SPACING.XS,
        ...FONT.BODY,
        backgroundColor: 'transparent',
        color: COLOR.TEXT_INK,
    },

    focusedInput: {
        borderBottomColor: COLOR.PRIMARY,
        borderBottomWidth: BORDER.WIDTH_FOCUS,
    },

    button: {
        ..._buttonBase,
        backgroundColor: COLOR.PRIMARY,
        borderRadius: BORDER.RADIUS_L,
        marginTop: SPACING.L,
    },

    submitButton: {
        ..._buttonBase,
        backgroundColor: COLOR.PRIMARY,
    },

    editButton: {
        ..._buttonBase,
        backgroundColor: COLOR.TEXT_MUTED,
        flex: 1,
        marginRight: SPACING.S,
    },

    buttonText: {
        color: COLOR.BG_PAPER,
        fontSize: 18,
        fontWeight: '700',
    },

    submitButtonText: {
        color: COLOR.BG_PAPER,
        fontSize: 17,
        fontWeight: 'bold',
    },

    secondaryButtonText: {
        color: COLOR.BG_PAPER,
        fontSize: 17,
        fontWeight: 'bold',
        letterSpacing: 0.5,
    },

    dataRow: {
        flexDirection: 'row',
        marginBottom: SPACING.M,
        alignItems: 'flex-start',
    },

    dataLabel: {
        ...FONT.BODY_STRONG,
        color: COLOR.TEXT_MUTED,
        marginRight: SPACING.S,
        minWidth: 90,
    },

    dataValue: {
        ...FONT.BODY,
        color: COLOR.TEXT_INK,
        flexShrink: 1,
    },

    userListWrapper: {
        width: '100%',
        alignItems: 'center',
        paddingBottom: SPACING.L,
    },

    userRow: {
        flexDirection: 'row',
        marginBottom: SPACING.S,
    },

    userLabel: {
        fontWeight: '600',
        color: COLOR.TEXT_MUTED,
        width: 90,
    },

    userValue: {
        color: COLOR.TEXT_INK,
        flexShrink: 1,
    },

    buttonsContainer: {
        marginTop: SPACING.L,
        width: '100%',
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'center',
    },

    submitButtonWrapper: {
        flex: 1,
        marginLeft: SPACING.S,
    },

    loadingContainer: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        paddingVertical: SPACING.XXL,
    }
});

export default styles;