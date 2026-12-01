import { useIsFocused } from '@react-navigation/native';
import { StackScreenProps } from '@react-navigation/stack';
import { LinearGradient } from 'expo-linear-gradient';
import { StatusBar } from 'expo-status-bar';
import React, { useContext, useEffect, useState } from 'react';
import { Alert, Image, StyleSheet, Text, TextInput, View } from 'react-native';
import { KeyboardAwareScrollView } from 'react-native-keyboard-aware-scroll-view';
import Spinner from 'react-native-loading-spinner-overlay';
import BigButton from '../components/BigButton';
import Spacer from '../components/Spacer';
import { AuthenticationContext } from '../context/AuthenticationContext';
import logoImg from '../images/logo.png';
import * as api from '../services/api';
import { getFromCache, setInCache } from '../services/caching';
import { User } from '../types/User';
import { isTokenExpired, sanitizeEmail, validateEmail } from '../utils';

export default function Login({ navigation }: StackScreenProps<any>) {
    // Access the authentication context to store the logged-in user's information.
    const authenticationContext = useContext(AuthenticationContext);

    // Store the email and password entered by the user.
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');

    // Track whether the email or password fields contain invalid values.
    const [emailIsInvalid, setEmailIsInvalid] = useState<boolean>();
    const [passwordIsInvalid, setPasswordIsInvalid] = useState<boolean>();

    // Store an authentication error message to display to the user.
    const [authError, setAuthError] = useState<string>();

    // Track whether a previously stored access token is valid.
    const [accessTokenIsValid, setAccessTokenIsValid] = useState<boolean>(false);

    // Show or hide the loading spinner while authentication is in progress.
    const [isAuthenticating, setIsAuthenticating] = useState<boolean>(false);

    // Check whether the Login screen is currently active.
    const isFocused = useIsFocused();

    // Load previously cached user information and access token when the component runs.
    useEffect(() => {
        getFromCache('userInfo').then(
            (cachedUserInfo) => authenticationContext?.setValue(cachedUserInfo as User),
            (error: any) => console.log(error)
        );

        // Check whether the cached access token is still valid.
        getFromCache('accessToken').then(
            (accessToken) => accessToken && !isTokenExpired(accessToken as string) && setAccessTokenIsValid(true),
            (error: any) => console.log(error)
        );

        // Display an alert when an authentication error is available.
        if (authError)
            Alert.alert('Authentication Error', authError, [{ text: 'Ok', onPress: () => setAuthError(undefined) }]);
    }, [authError]);

    // Navigate to the EventsMap screen if the user already has a valid token and user information.
    useEffect(() => {
        if (accessTokenIsValid && authenticationContext?.value) navigation.navigate('EventsMap');
    }, [accessTokenIsValid]);

    // Authenticate the user after validating the login form.
    const handleAuthentication = () => {
        if (formIsValid()) {
            setIsAuthenticating(true);

            // Send the email and password to the authentication API.
            api.authenticateUser(sanitizeEmail(email), password)
                .then((response) => {
                    // Cache the user information and access token for future use.
                    setInCache('userInfo', response.data.user);
                    setInCache('accessToken', response.data.accessToken);

                    // Update the authentication context with the authenticated user.
                    authenticationContext?.setValue(response.data.user);

                    // Hide the loading spinner after authentication succeeds.
                    setIsAuthenticating(false);

                    // Navigate to the EventsMap screen after successful login.
                    navigation.navigate('EventsMap');
                })
                .catch((error) => {
                    // Display the server error or a general error message if no response is available.
                    if (error.response) {
                        setAuthError(error.response.data);
                    } else {
                        setAuthError('Something went wrong.');
                    }

                    // Hide the loading spinner when authentication fails.
                    setIsAuthenticating(false);
                });
        }
    };

    // Check whether both email and password are valid before submitting the form.
    const formIsValid = () => {
        const emailIsValid = !isEmailInvalid();
        const passwordIsValid = !isPasswordInvalid();

        return emailIsValid && passwordIsValid;
    };

    // Validate the password by checking whether it contains at least six characters.
    const isPasswordInvalid = (): boolean => {
        const invalidCheck = password.length < 6;
        setPasswordIsInvalid(invalidCheck);

        return invalidCheck ? true : false;
    };

    // Validate the email address using the email validation utility.
    const isEmailInvalid = (): boolean => {
        const invalidCheck = !validateEmail(email);
        setEmailIsInvalid(invalidCheck);

        return invalidCheck ? true : false;
    };

    // Render the Login screen and its user interface components.
    return (
        <LinearGradient
            start={{ x: 0.0, y: 0.0 }}
            end={{ x: 1.0, y: 1.0 }}
            colors={['#031A62', '#00A3FF']}
            style={styles.gradientContainer}
        >
            {/* Display the StatusBar only while the Login screen is focused. */}
            {isFocused && <StatusBar animated translucent style="light" />}

            {/* Allow the screen to scroll when the keyboard is displayed. */}
            <KeyboardAwareScrollView
                style={styles.container}
                contentContainerStyle={{
                    padding: 24,
                    flexGrow: 1,
                    justifyContent: 'center',
                    alignItems: 'stretch',
                }}
            >
                {/* Display the application logo. */}
                <Image
                    resizeMode="contain"
                    style={{
                        width: 240,
                        height: 142,
                        alignSelf: 'center',
                    }}
                    source={logoImg}
                />

                <Spacer size={80} />

                {/* Email input field and validation feedback. */}
                <View style={styles.inputLabelRow}>
                    <Text style={styles.label}>Email</Text>
                    {emailIsInvalid && <Text style={styles.error}>invalid email</Text>}
                </View>

                <TextInput
                    style={[styles.input, emailIsInvalid && styles.invalid]}
                    onChangeText={(value) => setEmail(value)}
                    onEndEditing={isEmailInvalid}
                    keyboardType="email-address"
                    autoCapitalize="none"
                />

                {/* Password input field and validation feedback. */}
                <View style={styles.inputLabelRow}>
                    <Text style={styles.label}>Password</Text>
                    {passwordIsInvalid && <Text style={styles.error}>invalid password</Text>}
                </View>

                <TextInput
                    style={[styles.input, passwordIsInvalid && styles.invalid]}
                    secureTextEntry={true}
                    onChangeText={(value) => setPassword(value)}
                    onEndEditing={isPasswordInvalid}
                />

                <Spacer size={80} />

                {/* Submit the login form when the user presses the Login button. */}
                <BigButton
                    style={{ marginBottom: 8 }}
                    onPress={handleAuthentication}
                    label="Log in"
                    color="#FF8700"
                />

                {/* Display a loading overlay while the authentication request is processing. */}
                <Spinner
                    visible={isAuthenticating}
                    textContent={'Authenticating...'}
                    overlayColor="#031A62BF"
                    textStyle={styles.spinnerText}
                />
            </KeyboardAwareScrollView>
        </LinearGradient>
    );
}

// Define styles used by the Login screen and its UI components.
const styles = StyleSheet.create({
    gradientContainer: {
        flex: 1,
    },

    container: {
        flex: 1,
    },

    spinnerText: {
        fontSize: 16,
        fontFamily: 'Nunito_700Bold',
        color: '#fff',
    },

    label: {
        color: '#fff',
        fontFamily: 'Nunito_600SemiBold',
        fontSize: 15,
    },

    inputLabelRow: {
        flexDirection: 'row',
        justifyContent: 'space-between',
        alignItems: 'baseline',
        marginBottom: 4,
    },

    input: {
        backgroundColor: '#fff',
        borderWidth: 1.4,
        borderColor: '#D3E2E5',
        borderRadius: 8,
        height: 56,
        paddingTop: 16,
        paddingBottom: 16,
        paddingHorizontal: 24,
        marginBottom: 16,
        color: '#5C8599',
        fontFamily: 'Nunito_600SemiBold',
        fontSize: 15,
    },

    // Highlight invalid input fields with a red border.
    invalid: {
        borderColor: 'red',
    },

    error: {
        color: 'white',
        fontFamily: 'Nunito_600SemiBold',
        fontSize: 12,
    },
});