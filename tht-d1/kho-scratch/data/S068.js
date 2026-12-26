makeLesson("S068", {
  "scripts": [
    [
      0,
      [
        "flag"
      ],
      [
        "set",
        "Lời",
        0
      ],
      [
        "set",
        "Nhận",
        0
      ],
      [
        "say",
        "Chọn lời"
      ]
    ],
    [
      2,
      [
        "click"
      ],
      [
        "set",
        "Lời",
        [
          "+",
          1,
          [
            "mod",
            [
              "var",
              "Lời"
            ],
            2
          ]
        ]
      ],
      [
        "either",
        [
          "=",
          [
            "var",
            "Lời"
          ],
          2
        ],
        [
          [
            "say",
            "Mình xin lỗi vì đã làm sai"
          ]
        ],
        [
          [
            "say",
            "Tại bạn"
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
        "send",
        "Nói"
      ]
    ],
    [
      1,
      [
        "flag"
      ],
      [
        "wear",
        "Một"
      ]
    ],
    [
      1,
      [
        "receive",
        "Nói"
      ],
      [
        "either",
        [
          "=",
          [
            "var",
            "Lời"
          ],
          2
        ],
        [
          [
            "set",
            "Nhận",
            1
          ],
          [
            "wear",
            "Hai"
          ],
          [
            "say",
            "Làm hòa"
          ]
        ],
        [
          [
            "set",
            "Nhận",
            0
          ],
          [
            "wear",
            "Một"
          ],
          [
            "say",
            "Thử lại"
          ]
        ]
      ]
    ]
  ],
  "vars": [
    "Lời",
    "Nhận"
  ],
  "lists": {},
  "hiddenVars": [],
  "bugs": [
    {
      "path": [
        4,
        2,
        1
      ],
      "kind": "condition",
      "wrong": [
        "=",
        [
          "var",
          "Lời"
        ],
        1
      ]
    }
  ],
  "count": 1,
  "tests": {
    "Lời": 2,
    "Nhận": 1,
    "say": "Làm hòa",
    "otherWear": 2,
    "x": -40,
    "startX": -40
  },
  "hint": "Nhận sai lời:Đổi điều kiện Làm hòa từ lời 2 thành lời 1.",
  "positions": [
    [
      -40,
      0
    ],
    [
      50,
      10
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
    40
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
    "guide": "Bấm Lá thư lần 1 chọn “Tại bạn”; lần 2 chọn “Mình xin lỗi vì đã làm sai”. Bấm Bạn nhỏ để gửi lời. Bạn đồng hành chỉ mỉm cười với lời nhận trách nhiệm. Cờ xanh thử lại.",
    "call": "Hai bạn làm hòa hoặc thử nói lại",
    "alt": 4,
    "gestures": [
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
            "actor": 0
          }
        ],
        "expect": {
          "Lời": 2,
          "Nhận": 1,
          "say": "Làm hòa",
          "otherWear": 2,
          "x": -40,
          "startX": -40
        }
      },
      {
        "kind": "clicks",
        "steps": [
          {
            "actor": 2
          },
          {
            "actor": 0
          }
        ],
        "expect": {
          "Lời": 1,
          "Nhận": 0,
          "say": "Thử lại",
          "otherWear": 1,
          "x": -40,
          "startX": -40
        }
      },
      {
        "kind": "clicks",
        "steps": [
          {
            "actor": 0
          }
        ],
        "expect": {
          "Lời": 0,
          "Nhận": 0,
          "say": "Thử lại",
          "otherWear": 1,
          "x": -40,
          "startX": -40
        }
      }
    ]
  }
});
