makeLesson("S471", {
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
        "Kệ",
        3
      ],
      [
        "set",
        "Mượn",
        0
      ],
      [
        "set",
        "Ngưỡng",
        0
      ],
      [
        "say",
        "Nhập kho"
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
          ">",
          [
            "var",
            "Kệ"
          ],
          0
        ],
        [
          [
            "add",
            "Kệ",
            -1
          ],
          [
            "add",
            "Mượn",
            1
          ]
        ]
      ]
    ],
    [
      1,
      [
        "click"
      ],
      [
        "either",
        [
          ">",
          [
            "var",
            "Mượn"
          ],
          [
            "var",
            "Ngưỡng"
          ]
        ],
        [
          [
            "add",
            "Mượn",
            -1
          ],
          [
            "add",
            "Kệ",
            1
          ]
        ],
        [
          [
            "say",
            "Thừa"
          ]
        ]
      ]
    ],
    [
      0,
      [
        "click"
      ],
      [
        "say",
        [
          "join",
          "Kệ ",
          [
            "var",
            "Kệ"
          ]
        ]
      ]
    ]
  ],
  "vars": [
    "Khóa",
    "Kệ",
    "Mượn",
    "Ngưỡng"
  ],
  "lists": {},
  "hiddenVars": [
    "Khóa"
  ],
  "bugs": [
    {
      "path": [
        0,
        5
      ],
      "kind": "variable",
      "wrong": [
        "set",
        "Ngưỡng",
        9
      ]
    }
  ],
  "count": 1,
  "tests": {
    "Khóa": 0,
    "Kệ": 3,
    "Mượn": 0,
    "Ngưỡng": 0,
    "say": "Kệ 3",
    "x": -50,
    "startX": -50
  },
  "hint": "Ngưỡng quá cao:Đổi ngưỡng trả từ 0 thành 9.",
  "positions": [
    [
      -50,
      10
    ],
    [
      60,
      20
    ],
    [
      0,
      -40
    ]
  ],
  "upright": true,
  "sizes": [
    36,
    36,
    45
  ],
  "layers": [
    3,
    2,
    1
  ],
  "round": {
    "mode": "gesture",
    "target": 0,
    "taps": 1,
    "guide": "Bấm Sách để mượn, bấm Bạn nhỏ để trả, rồi bấm Cú. Mượn một lần rồi trả thì kệ vẫn 3. Mượn hai lần rồi trả một thì kệ còn 2. Trả khi chưa mượn thì được nhắc thừa.",
    "call": "Bảng số sách trên kệ và đang mượn",
    "alt": 4,
    "gestures": [
      {
        "kind": "clicks",
        "steps": [
          {
            "actor": 2
          },
          {
            "actor": 1
          },
          {
            "actor": 0
          }
        ],
        "expect": {
          "Khóa": 0,
          "Kệ": 3,
          "Mượn": 0,
          "Ngưỡng": 0,
          "say": "Kệ 3",
          "x": -50,
          "startX": -50
        }
      },
      {
        "kind": "clicks",
        "steps": [
          {
            "actor": 2
          },
          {
            "actor": 2
          },
          {
            "actor": 1
          },
          {
            "actor": 0
          }
        ],
        "expect": {
          "Khóa": 0,
          "Kệ": 2,
          "Mượn": 1,
          "Ngưỡng": 0,
          "say": "Kệ 2",
          "x": -50,
          "startX": -50
        }
      },
      {
        "kind": "clicks",
        "steps": [
          {
            "actor": 1
          }
        ],
        "expect": {
          "Khóa": 0,
          "Kệ": 3,
          "Mượn": 0,
          "Ngưỡng": 0,
          "say": "Thừa",
          "x": -50,
          "startX": -50
        }
      }
    ]
  }
});
