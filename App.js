import React, { useState } from 'react';
import { ScrollView, SafeAreaView, View } from 'react-native';
import { 
  PaperProvider, 
  Appbar, 
  Card, 
  Avatar, 
  Text, 
  Searchbar, 
  Chip, 
  Button, 
  Divider,
  useTheme 
} from 'react-native-paper';
import styles from './AppStyles';
import userData from './data.json';

export default function App() {
  const [searchQuery, setSearchQuery] = useState('');
  
  // Fungsi filter sederhana untuk fitur Searchbar
  const filteredUsers = userData.filter(user =>
    user.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <PaperProvider>
      <SafeAreaView style={{ flex: 1, backgroundColor: '#f0f2f5' }}>
        
        {/* 1. Header yang lebih dinamis */}
        <Appbar.Header elevated>
          <Appbar.Action icon="menu" onPress={() => {}} />
          <Appbar.Content title="User List" titleStyle={{ fontWeight: 'bold' }} />
          <Appbar.Action icon="dots-vertical" onPress={() => {}} />
        </Appbar.Header>

        {/* 2. Fitur Pencarian (Modifikasi Kreatif) */}
        <View style={{ padding: 15 }}>
          <Searchbar
            placeholder="Search users..."
            onChangeText={setSearchQuery}
            value={searchQuery}
            style={{ elevation: 2, backgroundColor: 'white' }}
          />
        </View>

        <ScrollView contentContainerStyle={[styles.container, { paddingBottom: 40 }]}>
          {filteredUsers.length > 0 ? (
            filteredUsers.map((user, index) => (
              
              // 3. Card Mewah dengan Chip dan Actions
              <Card key={index} style={{ width: 350, marginBottom: 20, borderRadius: 12 }}>
                
                {/* Bagian Atas Card */}
                <Card.Title
                  title={user.name}
                  titleStyle={{ fontWeight: 'bold' }}
                  subtitle={user.email}
                  left={(props) => (
                    <Avatar.Image 
                      {...props} 
                      source={{ uri: user.photo_url }} 
                    />
                  )}
                  right={(props) => (
                    <View style={{ marginRight: 15 }}>
                       {/* Menambahkan Badge Status */}
                       <Chip 
                        icon="circle" 
                        selectedColor={index % 2 === 0 ? "green" : "orange"}
                        textStyle={{ fontSize: 10 }}
                        compact
                       >
                        {index % 2 === 0 ? "Online" : "Away"}
                       </Chip>
                    </View>
                  )}
                />

                <Divider style={{ marginHorizontal: 15 }} />

                <Card.Content style={{ marginTop: 10 }}>
                  <Text variant="bodySmall" style={{ color: 'grey' }}>BIO</Text>
                  <Text variant="bodyMedium">
                    Professional developer and tech enthusiast based in Jakarta.
                  </Text>
                </Card.Content>

                {/* 4. Tombol Aksi (Poin Plus Kreativitas) */}
                <Card.Actions>
                  <Button icon="email-outline" mode="text" onPress={() => {}}>Contact</Button>
                  <Button icon="account-details" mode="contained" buttonColor="#6200ee" onPress={() => {}}>
                    View Profile
                  </Button>
                </Card.Actions>
              </Card>

            ))
          ) : (
            <Text style={{ marginTop: 20, color: 'grey' }}>No users found.</Text>
          )}
        </ScrollView>
        
      </SafeAreaView>
    </PaperProvider>
  );
}