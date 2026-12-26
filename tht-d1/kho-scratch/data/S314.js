makeLesson("S314", {
  "scripts": [
    [
      0,
      [
        "flag"
      ],
      [
        "set",
        "Mật",
        0
      ]
    ],
    [
      2,
      [
        "flag"
      ],
      [
        "go",
        -120,
        10
      ],
      [
        "wear",
        "Một"
      ],
      [
        "clone",
        "_myself_"
      ],
      [
        "go",
        120,
        10
      ],
      [
        "wear",
        "Hai"
      ]
    ],
    [
      2,
      [
        "click"
      ],
      [
        "if",
        [
          "=",
          [
            "costume",
            "number"
          ],
          2
        ],
        [
          [
            "add",
            "Mật",
            1
          ],
          [
            "say",
            "Hoa vàng!"
          ]
        ]
      ]
    ]
  ],
  "vars": [
    "Mật"
  ],
  "lists": {},
  "hiddenVars": [],
  "bugs": [
    {
      "path": [
        2,
        2,
        1
      ],
      "kind": "condition",
      "wrong": [
        "=",
        [
          "costume",
          "number"
        ],
        1
      ]
    }
  ],
  "count": 1,
  "tests": {
    "Mật": 1,
    "flowerCount": 2,
    "say": "Hoa vàng!"
  },
  "hint": "Đổi vị trí:Đổi trang phục vàng thành số 1 và sửa điều kiện.",
  "positions": [
    [
      -150,
      -100
    ],
    [
      150,
      -100
    ],
    [
      -120,
      10
    ]
  ],
  "upright": true,
  "sizes": [
    27,
    28,
    85
  ],
  "round": {
    "mode": "gesture",
    "target": 0,
    "taps": 1,
    "guide": "Bấm vào từng bông. Chỉ hoa vàng bên phải cho mật; hoa đỏ không cho mật. Hoa báo màu vàng, cờ xanh dựng lại. Đếm số lượt lấy mật đúng.",
    "call": "Bướm dẫn tới bông vàng còn sót",
    "alt": 4,
    "gestures": [
      {
        "kind": "timeline",
        "steps": [
          {
            "point": [
              120,
              10
            ],
            "name": "Hoa"
          }
        ],
        "expect": {
          "Mật": 1,
          "flowerCount": 2,
          "say": "Hoa vàng!"
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "point": [
              -120,
              10
            ],
            "name": "Hoa"
          },
          {
            "point": [
              -120,
              10
            ],
            "name": "Hoa"
          }
        ],
        "expect": {
          "Mật": 0,
          "flowerCount": 2
        }
      },
      {
        "kind": "timeline",
        "steps": [
          {
            "point": [
              120,
              10
            ],
            "name": "Hoa"
          },
          {
            "point": [
              120,
              10
            ],
            "name": "Hoa"
          }
        ],
        "expect": {
          "Mật": 2
        }
      }
    ]
  }
});
