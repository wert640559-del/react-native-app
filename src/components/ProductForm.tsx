// src/components/ProductForm.tsx
import React, { useState } from 'react';
import { 
  View, 
  Text, 
  TextInput, 
  StyleSheet, 
  Alert,
  ScrollView,
  ActivityIndicator
} from 'react-native';
import { ProductFormData } from '../types';

interface ProductFormProps {
  onSubmit: (data: ProductFormData) => Promise<void>;
  onCancel: () => void;
  isLoading?: boolean;
}

const ProductForm: React.FC<ProductFormProps> = ({ onSubmit, onCancel, isLoading = false }) => {
  const [formData, setFormData] = useState<ProductFormData>({
    name: '',
    price: '',
    imageUrl: '',
    description: ''
  });

  const [errors, setErrors] = useState<Partial<ProductFormData>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Improved URL validation with regex
  const isValidUrl = (url: string): boolean => {
    const urlRegex = /^(https?:\/\/)?([\da-z.-]+)\.([a-z.]{2,6})([/\w .-]*)*\/?$/;
    return urlRegex.test(url);
  };

  const validateForm = (): boolean => {
    const newErrors: Partial<ProductFormData> = {};

    if (!formData.name.trim()) {
      newErrors.name = 'Nama produk wajib diisi';
    } else if (formData.name.trim().length < 2) {
      newErrors.name = 'Nama produk minimal 2 karakter';
    }

    if (!formData.price.trim()) {
      newErrors.price = 'Harga wajib diisi';
    } else if (isNaN(Number(formData.price)) || Number(formData.price) <= 0) {
      newErrors.price = 'Harga harus berupa angka positif';
    }

    if (!formData.imageUrl.trim()) {
      newErrors.imageUrl = 'URL gambar wajib diisi';
    } else if (!isValidUrl(formData.imageUrl)) {
      newErrors.imageUrl = 'URL gambar harus valid (contoh: https://example.com/image.jpg)';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async () => {
    if (validateForm()) {
      setIsSubmitting(true);
      
      try {
        // Simulate minimum 1 second loading untuk melihat loading indicator
        const minimumDelay = new Promise<void>((resolve) => setTimeout(resolve, 1000)); // Minimum 1 second delay
        await Promise.all([
          onSubmit(formData),
          minimumDelay
        ]);
        
        setFormData({ name: '', price: '', imageUrl: '', description: '' });
        setErrors({});
      } catch (error) {
        Alert.alert('Error', 'Gagal menambah produk');
      } finally {
        setIsSubmitting(false);
      }
    }
  };

  const handleChange = (field: keyof ProductFormData, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    // Clear error when user starts typing
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: undefined }));
    }
  };

  const isFormDisabled = isLoading || isSubmitting;

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.formTitle}>Tambah Produk Baru</Text>
      
      <View style={styles.inputGroup}>
        <Text style={styles.label}>Nama Produk *</Text>
        <TextInput
          style={[styles.input, errors.name && styles.inputError]}
          value={formData.name}
          onChangeText={(text) => handleChange('name', text)}
          placeholder="Masukkan nama produk"
          editable={!isFormDisabled}
        />
        {errors.name && <Text style={styles.errorText}>{errors.name}</Text>}
      </View>

      <View style={styles.inputGroup}>
        <Text style={styles.label}>Harga *</Text>
        <TextInput
          style={[styles.input, errors.price && styles.inputError]}
          value={formData.price}
          onChangeText={(text) => handleChange('price', text)}
          placeholder="Masukkan harga"
          keyboardType="numeric"
          editable={!isFormDisabled}
        />
        {errors.price && <Text style={styles.errorText}>{errors.price}</Text>}
      </View>

      <View style={styles.inputGroup}>
        <Text style={styles.label}>URL Gambar *</Text>
        <TextInput
          style={[styles.input, errors.imageUrl && styles.inputError]}
          value={formData.imageUrl}
          onChangeText={(text) => handleChange('imageUrl', text)}
          placeholder="https://example.com/image.jpg"
          editable={!isFormDisabled}
        />
        {errors.imageUrl && <Text style={styles.errorText}>{errors.imageUrl}</Text>}
      </View>

      <View style={styles.inputGroup}>
        <Text style={styles.label}>Deskripsi</Text>
        <TextInput
          style={[styles.input, styles.textArea]}
          value={formData.description}
          onChangeText={(text) => handleChange('description', text)}
          placeholder="Masukkan deskripsi produk"
          multiline
          numberOfLines={3}
          editable={!isFormDisabled}
        />
      </View>

      <View style={styles.buttonContainer}>
        <Text 
          style={[styles.button, styles.cancelButton, isFormDisabled && styles.buttonDisabled]} 
          onPress={onCancel}
        >
          Batal
        </Text>
        <View style={[styles.button, styles.submitButton, isFormDisabled && styles.buttonDisabled]}>
          {isSubmitting ? (
            <View style={styles.loadingContainer}>
              <ActivityIndicator size="small" color="#fff" />
              <Text style={styles.loadingText}>Memproses...</Text>
            </View>
          ) : (
            <Text 
              style={styles.buttonText}
              onPress={handleSubmit}
            >
              Tambah Produk
            </Text>
          )}
        </View>
      </View>

      {isSubmitting && (
        <View style={styles.loadingOverlay}>
          <View style={styles.loadingBox}>
            <ActivityIndicator size="large" color="#007AFF" />
            <Text style={styles.loadingMessage}>Menambahkan produk...</Text>
            <Text style={styles.loadingSubmessage}>Harap tunggu sebentar</Text>
          </View>
        </View>
      )}
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 16,
  },
  formTitle: {
    fontSize: 18,
    fontWeight: '600',
    color: '#333',
    textAlign: 'center',
    marginBottom: 20,
  },
  inputGroup: {
    marginBottom: 16,
  },
  label: {
    fontSize: 14,
    fontWeight: '500',
    color: '#333',
    marginBottom: 6,
  },
  input: {
    borderWidth: 1,
    borderColor: '#ddd',
    borderRadius: 6,
    padding: 12,
    fontSize: 14,
    backgroundColor: '#fff',
  },
  textArea: {
    minHeight: 80,
    textAlignVertical: 'top',
  },
  inputError: {
    borderColor: '#ff3b30',
  },
  errorText: {
    color: '#ff3b30',
    fontSize: 12,
    marginTop: 4,
  },
  buttonContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 20,
    marginBottom: 20,
  },
  button: {
    paddingVertical: 12,
    paddingHorizontal: 24,
    borderRadius: 6,
    minWidth: 120,
    alignItems: 'center',
    justifyContent: 'center',
  },
  buttonText: {
    color: '#fff',
    fontWeight: '600',
    fontSize: 14,
  },
  cancelButton: {
    backgroundColor: '#6c757d',
  },
  submitButton: {
    backgroundColor: '#007AFF',
  },
  buttonDisabled: {
    opacity: 0.6,
  },
  loadingContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  loadingText: {
    color: '#fff',
    fontSize: 12,
  },
  loadingOverlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(0, 0, 0, 0.5)',
    justifyContent: 'center',
    alignItems: 'center',
    zIndex: 1000,
  },
  loadingBox: {
    backgroundColor: '#fff',
    padding: 24,
    borderRadius: 12,
    alignItems: 'center',
    minWidth: 200,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 4,
    elevation: 5,
  },
  loadingMessage: {
    fontSize: 16,
    fontWeight: '600',
    color: '#333',
    marginTop: 12,
    marginBottom: 4,
  },
  loadingSubmessage: {
    fontSize: 12,
    color: '#666',
    textAlign: 'center',
  },
});

export default ProductForm;