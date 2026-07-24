// Система аутентификации для AI IDE
// Email: izi-izi077@yandex.ru
// Телефон: +79930660333
// Пароль: D100cbank

import crypto from 'crypto';

export interface ПользовательДанные {
  id: string;
  email?: string;
  телефон?: string;
  имя: string;
  созданВ: Date;
  последнийВход: Date;
  запомнитьНа30Дней?: boolean;
}

export interface СессияДанные {
  userId: string;
  токен: string;
  истекаетВ: Date;
  запомнена: boolean;
}

// Встроенный учетный запис
const ГЛАВНЫЙ_АККАУНТ = {
  email: 'izi-izi077@yandex.ru',
  телефон: '+79930660333',
  пароль: 'D100cbank',
  имя: 'Главный Администратор',
};

// Хэширование пароля (простое - в продакшене использовать bcrypt)
function хэшпароль(пароль: string): string {
  return crypto.createHash('sha256').update(пароль).digest('hex');
}

function проверитьПароль(введенный: string, правильный: string): boolean {
  return хэшпароль(введенный) === правильный;
}

// В памяти хранение сессий (в продакшене использовать Redis/БД)
const АКТИВНЫЕ_СЕССИИ = new Map<string, СессияДанные>();

export async function вход(
  имяПользователя: string,
  пароль: string,
  запомнить: boolean = false
): Promise<{ успех: boolean; ошибка?: string; токен?: string; пользователь?: ПользовательДанные }> {
  // Проверяем по email или телефону
  const являетсяEmail = имяПользователя.includes('@');
  const совпадаетEmail = являетсяEmail && имяПользователя === ГЛАВНЫЙ_АККАУНТ.email;
  const совпадаетТелефон = !являетсяEmail && имяПользователя === ГЛАВНЫЙ_АККАУНТ.телефон;

  if (!совпадаетEmail && !совпадаетТелефон) {
    return { успех: false, ошибка: 'Пользователь не найден' };
  }

  // Проверяем пароль
  if (!проверитьПароль(пароль, ГЛАВНЫЙ_АККАУНТ.пароль)) {
    return { успех: false, ошибка: 'Неправильный пароль' };
  }

  // Создаем сессию
  const токен = crypto.randomBytes(32).toString('hex');
  const пользователь: ПользовательДанные = {
    id: 'admin-001',
    email: ГЛАВНЫЙ_АККАУНТ.email,
    телефон: ГЛАВНЫЙ_АККАУНТ.телефон,
    имя: ГЛАВНЫЙ_АККАУНТ.имя,
    созданВ: new Date(),
    последнийВход: new Date(),
    запомнитьНа30Дней: запомнить,
  };

  const сессия: СессияДанные = {
    userId: пользователь.id,
    токен,
    истекаетВ: запомнить ? новаяДата(30) : новаяДата(1),
    запомнена: запомнить,
  };

  АКТИВНЫЕ_СЕССИИ.set(токен, сессия);

  // Сохраняем в localStorage (на фронте)
  if (typeof window !== 'undefined') {
    localStorage.setItem('auth_token', токен);
    if (запомнить) {
      localStorage.setItem('auth_remember', 'true');
      localStorage.setItem('auth_user', JSON.stringify(пользователь));
    }
  }

  return {
    успех: true,
    токен,
    пользователь,
  };
}

export async function выход(): Promise<void> {
  if (typeof window !== 'undefined') {
    localStorage.removeItem('auth_token');
    localStorage.removeItem('auth_remember');
    localStorage.removeItem('auth_user');
  }
}

export async function проверитьСессию(токен: string): Promise<ПользовательДанные | null> {
  const сессия = АКТИВНЫЕ_СЕССИИ.get(токен);

  if (!сессия) {
    return null;
  }

  if (сессия.истекаетВ < new Date()) {
    АКТИВНЫЕ_СЕССИИ.delete(токен);
    return null;
  }

  return {
    id: сессия.userId,
    email: ГЛАВНЫЙ_АККАУНТ.email,
    телефон: ГЛАВНЫЙ_АККАУНТ.телефон,
    имя: ГЛАВНЫЙ_АККАУНТ.имя,
    созданВ: new Date(),
    последнийВход: new Date(),
  };
}

export async function восстановитьПароль(
  имяПользователя: string
): Promise<{ успех: boolean; ошибка?: string; сообщение?: string }> {
  const являетсяEmail = имяПользователя.includes('@');
  const совпадаетEmail = являетсяEmail && имяПользователя === ГЛАВНЫЙ_АККАУНТ.email;
  const совпадаетТелефон = !являетсяEmail && имяПользователя === ГЛАВНЫЙ_АККАУНТ.телефон;

  if (!совпадаетEmail && !совпадаетТелефон) {
    return { успех: false, ошибка: 'Пользователь не найден' };
  }

  // В реальной системе отправить письмо/SMS
  // Здесь просто возвращаем сообщение
  const контакт = совпадаетEmail ? ГЛАВНЫЙ_АККАУНТ.email : ГЛАВНЫЙ_АККАУНТ.телефон;
  return {
    успех: true,
    сообщение: `Инструкции по восстановлению отправлены на ${контакт}`,
  };
}

function новаяДата(днейДобавить: number): Date {
  const дата = new Date();
  дата.setDate(дата.getDate() + днейДобавить);
  return дата;
}
