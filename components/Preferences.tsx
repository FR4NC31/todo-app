import { View, Text, Switch } from 'react-native'
import React, { useState } from 'react'
import useTheme from '@/hooks/useTheme'
import { createSettingsStyles } from '@/assets/styles/settings.styles'
import { LinearGradient } from 'expo-linear-gradient'
import { Ionicons } from '@expo/vector-icons'

const Preferences = () => {
  const [isAutoSync, setIsAutoSync] = useState(true)
  const [isNotificationEnabled, setIsNotificationEnabled] = useState(true)
  const {isDark, toggleDarkMode, colors} = useTheme()

  const settingsStyles = createSettingsStyles(colors)
  return (
    <LinearGradient
        colors={colors.gradients.surface}
        style={settingsStyles.section}
    >
        <Text style={settingsStyles.sectionTitle}>Preferences</Text>
        <View style={settingsStyles.settingItem}>
            <View style={settingsStyles.settingLeft}>
                <LinearGradient
                    colors={colors.gradients.primary}
                    style={settingsStyles.settingIcon}
                >
                    <Ionicons name="moon" size={20} color="#fff" />
                </LinearGradient>
                <Text style={settingsStyles.settingText}>Dark Mode</Text>
            </View>
                <Switch 
                    value={isDark}
                    onValueChange={toggleDarkMode}
                    thumbColor={'#fff'}
                    trackColor={{false: colors.border, true: colors.primary}}
                />
        </View>
        <View style={settingsStyles.settingItem}>
            <View style={settingsStyles.settingLeft}>
                <LinearGradient
                    colors={colors.gradients.warning}
                    style={settingsStyles.settingIcon}
                >
                    <Ionicons name="notifications" size={20} color="#fff" />
                </LinearGradient>
                <Text style={settingsStyles.settingText}>Notifications</Text>
            </View>
                <Switch 
                    value={isNotificationEnabled}
                    onValueChange={() => setIsNotificationEnabled(!isNotificationEnabled)}
                    thumbColor={'#fff'}
                    trackColor={{false: colors.border, true: colors.warning}}
                />
        </View>
        <View style={settingsStyles.settingItem}>
            <View style={settingsStyles.settingLeft}>
                <LinearGradient
                    colors={colors.gradients.success}
                    style={settingsStyles.settingIcon}
                >
                    <Ionicons name="moon" size={20} color="#fff" />
                </LinearGradient>
                <Text style={settingsStyles.settingText}>Sync</Text>
            </View>
                <Switch 
                    value={isAutoSync}
                    onValueChange={() => setIsAutoSync(!isAutoSync)}
                    thumbColor={'#fff'}
                    trackColor={{false: colors.border, true: colors.success}}
                />
        </View>
    </LinearGradient>
  )
}

export default Preferences