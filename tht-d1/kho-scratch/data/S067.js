makeLesson("S067", {
  "scripts": [
    [
      0,
      [
        "flag"
      ],
      [
        "set",
        "Khóa",
        0
      ],
      [
        "set",
        "Lời",
        0
      ],
      [
        "back",
        "Ngày"
      ],
      [
        "go",
        -40,
        10
      ],
      [
        "say",
        "Đêm chưa tắt"
      ]
    ],
    [
      0,
      [
        "click"
      ],
      [
        "if",
        [
          "=",
          [
            "var",
            "Khóa"
          ],
          0
        ],
        [
          [
            "set",
            "Khóa",
            1
          ],
          [
            "back",
            "Đêm"
          ],
          [
            "wear",
            "Hai"
          ],
          [
            "add",
            "Lời",
            1
          ],
          [
            "send",
            "Im"
          ]
        ]
      ]
    ],
    [
      1,
      [
        "receive",
        "Im"
      ],
      [
        "say",
        "Chúc ngủ ngon"
      ]
    ],
    [
      2,
      [
        "receive",
        "Im"
      ],
      [
        "wear",
        "Hai"
      ]
    ]
  ],
  "vars": [
    "Khóa",
    "Lời"
  ],
  "lists": {},
  "hiddenVars": [
    "Khóa"
  ],
  "bugs": [
    {
      "path": [
        1,
        2,
        2,
        0
      ],
      "kind": "omit"
    }
  ],
  "count": 1,
  "tests": {
    "back": 2,
    "Lời": 1,
    "Khóa": 1,
    "say": "Chúc ngủ ngon"
  },
  "hint": "Bấm trùng cộng lời:Bỏ khối đặt Khóa thành 1.",
  "positions": [
    [
      -40,
      10
    ],
    [
      90,
      40
    ],
    [
      160,
      10
    ]
  ],
  "upright": true,
  "sizes": [
    36,
    36,
    55
  ],
  "layers": [
    3,
    2,
    1
  ],
  "round": {
    "mode": "click",
    "target": 0,
    "taps": 2,
    "guide": "Bấm Đèn một lần. Cảnh chuyển đêm, Đèn tắt dáng và Cửa trăng mở. Lần bấm thứ hai không cộng thêm lời.",
    "call": "Cảnh đêm còn một lời chúc",
    "alt": 4
  }
});
